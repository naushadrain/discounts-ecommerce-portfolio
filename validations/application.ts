import { z } from "zod";

const optionalText=z.string().trim().max(300);
const optionalUrl=z.string().trim().max(1000).refine(v=>!v || (URL.canParse(v) && new URL(v).protocol==="https:"),"Enter a valid HTTPS URL.");
export function applicationSchema(requireSalary:boolean) {
  return z.object({
    name:z.string().trim().min(1,"Enter your full name.").max(160),
    email:z.string().trim().email("Enter a valid email address.").max(254),
    phone:z.string().trim().regex(/^\+?[\d() .-]{6,30}$/,"Enter a telephone number with area or country code."),
    city:z.string().trim().min(1,"Enter your current city or country.").max(160),
    designation:optionalText, experience:optionalText.refine(v=>!v || /^\d+(\.\d+)?$/.test(v),"Enter a non-negative number of years."),
    skills:z.string().trim().min(1,"Describe your relevant skills.").max(2000),qualification:optionalText,
    linkedin:optionalUrl,github:optionalUrl,portfolio:optionalUrl,availability:optionalText,
    salary:optionalText.refine(v=>!requireSalary || !!v,"Enter your salary expectation and currency."),
    privacy:z.boolean().refine(Boolean,"Consent is required to apply."),accurate:z.boolean().refine(Boolean,"Confirm the information is accurate."),
  });
}
export type ApplicationValues=z.infer<ReturnType<typeof applicationSchema>>;
export function documentError(file:File|undefined,required:boolean) {
  if(!file?.size)return required?"Select a PDF résumé.":undefined;
  if(!/\.pdf$/i.test(file.name) || (file.type && file.type!=="application/pdf"))return "Choose a PDF file.";
  if(file.size>5*1024*1024)return "Choose a PDF smaller than or equal to 5 MB.";
}
