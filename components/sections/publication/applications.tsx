"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRef, useState } from "react";
import Link from "next/link";
import type { Job } from "@/types/job";
import { applicationSchema, documentError, type ApplicationValues } from "@/validations/application";
import { useDeadline } from "./directory";

const fields = [
  ["name","Full name","text"],["email","Email address","email"],["phone","Phone number","tel"],["city","Current city or country","text"],
  ["designation","Current designation (optional)","text"],["experience","Years of experience (optional)","text"],["skills","Relevant skills","text"],
  ["qualification","Highest qualification (optional)","text"],["linkedin","LinkedIn URL (optional)","url"],["github","GitHub URL (optional)","url"],
  ["portfolio","Portfolio URL (optional)","url"],["availability","Availability or notice period (optional)","text"],["salary","Expected salary and currency","text"],
] as const;
const documents=[["resume","CV or résumé"],["letter","Cover letter (optional)"],["supporting","Supporting document (optional)"]] as const;

export function ApplicationAccess({job,apply=false,endpoint}:{job:Job;apply?:boolean;endpoint?:string}) {
  const expired=useDeadline(job.applicationDeadline);
  if(expired || job.status!=="Open" || !job.isPublished)return <p role="status">Applications for this position are closed.</p>;
  if(!apply)return <Link className="brand-button" href={"/careers/"+job.slug+"/apply"}>Application instructions</Link>;
  if(job.applicationMethod==="online" && endpoint && job.applicantNotice)return <ApplicationForm job={job} endpoint={endpoint}/>;
  return <div className="pub-empty"><p>Online applications through this website are currently unavailable.</p>
    {job.applicationMethod==="external" && job.applicationUrl?.startsWith("https://") && <a href={job.applicationUrl}>Apply through the approved recruitment site</a>}
    {job.applicationMethod==="email" && job.applicationEmail && <a href={"mailto:"+job.applicationEmail}>{job.applicationEmail}</a>}</div>;
}
function ApplicationForm({job,endpoint}:{job:Job;endpoint:string}) {
  const form=useRef<HTMLFormElement>(null);
  const [notice,setNotice]=useState(""),[fileErrors,setFileErrors]=useState<Record<string,string>>({});
  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<ApplicationValues>({resolver:zodResolver(applicationSchema(!!job.requireExpectedSalary)),defaultValues:{salary:""}});
  async function submit(values:ApplicationValues) {
    setNotice("");
    if(!form.current)return;
    if(job.applicationDeadline && Date.now()>=Date.parse(job.applicationDeadline)){setNotice("The application deadline has passed.");return;}
    const payload=new FormData();
    const invalid:Record<string,string>={};
    for(const [key] of documents) {
      const field=form.current.elements.namedItem(key) as HTMLInputElement;
      const file=field.files?.[0];const error=documentError(file,key==="resume");
      if(error)invalid[key]=error;else if(file)payload.append(key,file);
    }
    setFileErrors(invalid);
    if(Object.keys(invalid).length){(form.current.elements.namedItem(Object.keys(invalid)[0]) as HTMLElement).focus();return;}
    for(const [key,value] of Object.entries(values))if(value!=="" && (key!=="salary" || job.requireExpectedSalary))payload.append(key,String(value));
    payload.append("job",job.slug);
    try{
      const response=await fetch(endpoint,{method:"POST",body:payload,credentials:"omit",redirect:"error",headers:{Accept:"application/json"},signal:AbortSignal.timeout(30000)});
      if(!response.ok || (await response.json()).received!==true)throw Error();
      setNotice("Your application was received.");
    }catch{setNotice("Receipt could not be confirmed. Please contact the recruitment team before sending again.");}
  }
  if(notice==="Your application was received.")return <p role="status">{notice}</p>;
  return <form ref={form} className="pub-form" noValidate onSubmit={event=>{void handleSubmit(submit)(event);}}><p>Applying for <strong>{job.title}</strong></p>
    {fields.filter(([key])=>key!=="salary" || job.requireExpectedSalary).map(([key,label,type])=><label key={key}>{label}<input type={type} {...register(key)} aria-invalid={!!errors[key]} aria-describedby={errors[key]?key+"-error":undefined}/>{errors[key] && <span id={key+"-error"} role="alert">{errors[key].message}</span>}</label>)}
    <fieldset><legend>Application documents</legend><p>PDF files, up to 5 MB each.</p>{documents.map(([key,label])=><label key={key}>{label}<input type="file" name={key} accept="application/pdf,.pdf" aria-invalid={!!fileErrors[key]} aria-describedby={fileErrors[key]?key+"-error":undefined}/>{fileErrors[key] && <span id={key+"-error"} role="alert">{fileErrors[key]}</span>}</label>)}</fieldset>
    <fieldset><legend>Applicant privacy and consent</legend><p>{job.applicantNotice}</p>{([["privacy","I consent to processing my information for this application."],["accurate","I confirm the information supplied is accurate."]] as const).map(([key,label])=><label key={key}><span><input type="checkbox" {...register(key)} aria-invalid={!!errors[key]} aria-describedby={errors[key]?key+"-error":undefined}/> {label}</span>{errors[key] && <span role="alert" id={key+"-error"}>{errors[key].message}</span>}</label>)}</fieldset>
    <button className="brand-button" disabled={isSubmitting}>{isSubmitting?"Sending…":"Submit application"}</button><p role="status">{notice}</p></form>;
}
