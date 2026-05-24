"use client";

import { motion } from "framer-motion";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  TrendingUp,
  DollarSign,
  Sparkles,
} from "lucide-react";

type AuditResultsProps = {
  result: any;
};

export default function AuditResults({
  result,
}: AuditResultsProps) {
  return (
    <div className="mt-12 space-y-8">
      {/* HERO SAVINGS CARD */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="rounded-3xl border shadow-xl overflow-hidden">
          <CardContent className="p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-green-100">
                <TrendingUp className="text-green-600 w-7 h-7" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Potential Savings
                </p>

                <h2 className="text-4xl font-bold">
                  ${result.totalSavings}/mo
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="w-4 h-4" />

              <p>
                Estimated Annual Savings:
                <span className="font-semibold text-black ml-2">
                  $
                  {result.annualSavings}
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* RECOMMENDATIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {result?.recommendations?.map(
          (item: any, index: number) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.1,
              }}
            >
              <Card className="rounded-3xl h-full border shadow-sm hover:shadow-xl transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="capitalize text-2xl">
                      {item.tool}
                    </CardTitle>

                    <div className="p-2 rounded-xl bg-blue-100">
                      <Sparkles className="w-5 h-5 text-blue-600" />
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Current
                    </span>

                    <span className="font-medium capitalize">
                      {item.currentPlan}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Recommended
                    </span>

                    <span className="font-medium capitalize text-green-600">
                      {item.recommendedPlan}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Savings
                    </span>

                    <span className="font-bold text-green-600">
                      ${item.savings}/mo
                    </span>
                  </div>

                  <div className="pt-4 border-t">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.reason}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        )}
      </div>
    </div>
  );
}