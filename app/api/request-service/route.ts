import { NextResponse } from "next/server";
import { Resend } from "resend";
import { requestServiceSchema } from "@/lib/request-schema";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = requestServiceSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json({ok:false, error:"Invalid request", issues:parsed.error.flatten()}, {status:400});
    }

    const data = parsed.data;
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.SERVICE_REQUEST_EMAIL;
    const from = process.env.SERVICE_FROM_EMAIL || "ColdNest Website <onboarding@resend.dev>";

    if (apiKey && to) {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from,
        to,
        subject:`New ColdNest service request — ${data.service}`,
        html:`
          <h2>New Service Request</h2>
          <p><strong>Service:</strong> ${data.service}</p>
          <p><strong>System:</strong> ${data.system}</p>
          <p><strong>Preferred date:</strong> ${data.preferredDate}</p>
          <p><strong>Time window:</strong> ${data.timeWindow}</p>
          <p><strong>Customer:</strong> ${data.firstName} ${data.lastName}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Address:</strong> ${data.address}, ${data.city}, ${data.zip}</p>
          <p><strong>Message:</strong> ${data.message || "—"}</p>
          ${data.estimateLow && data.estimateHigh ? `<p><strong>Website estimate:</strong> $${data.estimateLow.toLocaleString()} – $${data.estimateHigh.toLocaleString()}</p>` : ""}
        `
      });
    } else {
      console.log("ColdNest service request (email env vars not configured):", data);
    }

    return NextResponse.json({ok:true});
  } catch (error) {
    console.error(error);
    return NextResponse.json({ok:false, error:"Server error"}, {status:500});
  }
}
