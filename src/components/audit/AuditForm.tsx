"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import AuditResults from "./AuditResults";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ToolForm = {
  name: string;
  plan: string;
  seats: number;
  monthlySpend: number;
};

const TOOL_OPTIONS = {
  chatgpt: ["plus", "team", "enterprise"],
  claude: ["pro", "team", "max"],
  cursor: ["pro", "business"],
  copilot: ["individual", "business"],
  gemini: ["pro", "ultra"],
  windsurf: ["pro", "teams"],
};

export default function AuditForm() {

    const router = useRouter()
  const [selectedTool, setSelectedTool] =
    useState("chatgpt");

  const [selectedPlan, setSelectedPlan] =
    useState("team");

  const [result, setResult] = useState<any>(null);

  const { register, handleSubmit, setValue } =
    useForm<ToolForm>({
      defaultValues: {
        name: "chatgpt",
        plan: "team",
        seats: 2,
        monthlySpend: 60,
      },
    });

  const onSubmit = async (data: ToolForm) => {
    const response = await fetch("/api/audit", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        tools: [data],
      }),
    });

    const auditResult = await response.json();
     
    setResult(auditResult);

    router.push(`/audit/${auditResult.slug}`);
  };

  return (
    <div className="max-w-4xl mx-auto py-16 px-4">
      <Card className="rounded-3xl shadow-xl border">
        <CardHeader>
          <CardTitle className="text-4xl font-bold">
            AI Spend Audit
          </CardTitle>

          <p className="text-muted-foreground">
            Analyze and optimize your AI tool
            spending.
          </p>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            {/* TOOL */}
            <div className="space-y-2">
              <Label>Tool</Label>

              <Select
                defaultValue="chatgpt"
                onValueChange={(value) => {
                  setSelectedTool(value);

                  setValue("name", value);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Tool" />
                </SelectTrigger>

                <SelectContent>
                  {Object.keys(TOOL_OPTIONS).map(
                    (tool) => (
                      <SelectItem
                        key={tool}
                        value={tool}
                      >
                        {tool}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
            </div>

            {/* PLAN */}
            <div className="space-y-2">
              <Label>Plan</Label>

              <Select
                defaultValue="team"
                onValueChange={(value) => {
                  setSelectedPlan(value);

                  setValue("plan", value);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Plan" />
                </SelectTrigger>

                <SelectContent>
                  {TOOL_OPTIONS[
                    selectedTool as keyof typeof TOOL_OPTIONS
                  ]?.map((plan) => (
                    <SelectItem
                      key={plan}
                      value={plan}
                    >
                      {plan}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* SEATS */}
            <div className="space-y-2">
              <Label>Seats</Label>

              <Input
                type="number"
                {...register("seats", {
                  valueAsNumber: true,
                })}
              />
            </div>

            {/* MONTHLY SPEND */}
            <div className="space-y-2">
              <Label>Monthly Spend ($)</Label>

              <Input
                type="number"
                {...register("monthlySpend", {
                  valueAsNumber: true,
                })}
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-base"
            >
              Generate Audit
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* RESULTS */}
      {result && <AuditResults result={result} />}
    </div>
  );
}