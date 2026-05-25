"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import { Button } from "@/components/ui/button";

type LeadCaptureProps = {
  auditId: string;
};

type LeadFormData = {
  email: string;
  companyName?: string;
  role?: string;
  teamSize?: number;
};

export default function LeadCapture({
  auditId,
}: LeadCaptureProps) {

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const {
    register,
    handleSubmit,
    reset,
  } = useForm<LeadFormData>();

  const onSubmit = async (
    data: LeadFormData
  ) => {

    try {

      setLoading(true);

      const response = await fetch(
        "/api/leads",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            ...data,

            auditId,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to save lead"
        );
      }

      setSuccess(true);

      reset();

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);
    }
  };

  return (
    <Card className="rounded-3xl shadow-sm mt-10">
      <CardHeader>
        <CardTitle className="text-3xl">
          Get Your Full Report
        </CardTitle>

        <p className="text-muted-foreground mt-2">
          Save your audit and receive
          future optimization insights.
        </p>
      </CardHeader>

      <CardContent>

        {success ? (

          <div className="border rounded-2xl p-6 bg-green-50 border-green-200">
            <h3 className="text-xl font-semibold text-green-700">
              Report Saved Successfully
            </h3>

            <p className="text-green-600 mt-2">
              Your audit details have
              been captured successfully.
            </p>
          </div>

        ) : (

          <form
            onSubmit={handleSubmit(
              onSubmit
            )}
            className="space-y-6"
          >

            {/* EMAIL */}
            <div className="space-y-2">
              <Label>Email *</Label>

              <Input
                type="email"
                placeholder="founder@company.com"
                required
                {...register("email")}
              />
            </div>

            {/* COMPANY */}
            <div className="space-y-2">
              <Label>
                Company Name
              </Label>

              <Input
                placeholder="Acme Inc."
                {...register(
                  "companyName"
                )}
              />
            </div>

            {/* ROLE */}
            <div className="space-y-2">
              <Label>Role</Label>

              <Input
                placeholder="Founder / CTO"
                {...register("role")}
              />
            </div>

            {/* TEAM SIZE */}
            <div className="space-y-2">
              <Label>Team Size</Label>

              <Input
                type="number"
                placeholder="10"
                {...register(
                  "teamSize",
                  {
                    valueAsNumber: true,
                  }
                )}
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 rounded-2xl text-base"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : "Get Full Report"}
            </Button>

          </form>
        )}
      </CardContent>
    </Card>
  );
}