"use client";

// The @vapi-ai/web package exports a default Vapi class (not a createVapiClient helper).
// Instantiate that class on the client with your public token.
import Vapi from "@vapi-ai/web";

export const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_WEB_TOKEN || "");
