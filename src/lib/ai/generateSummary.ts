import { openai } from "./openai";


const generateSummary = async ( recommendations: any[],
  totalSavings: number) => {
    try {
       const prompt = `
You are an AI financial auditor.

Generate a concise 100-word audit summary.

Recommendations:
${JSON.stringify(recommendations)}

Total Monthly Savings:
$${totalSavings}

Tone:
Professional, concise, startup-friendly.
`; 


const response = await openai.chat.completions.create({
    model:"gpt-4.1-mini",
    messages:[
        {
            role:'system',
            content:"You are a SaaS AI spending auditor."
        },
        {
            role:'user',
            content:prompt
        }
    ],
    max_completion_tokens:150
})

return (response.choices[0].message.content ?? "Your AI stack has potential optimization opportunities.")
    } catch (error) {
        console.error(error);

    return "Your AI stack has optimization opportunities that may reduce unnecessary spending.";
    }
  }

  export default generateSummary;