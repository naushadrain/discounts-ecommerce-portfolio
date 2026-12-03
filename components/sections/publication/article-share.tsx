"use client";
import { useState } from "react";
export function ArticleShare({title}:{title:string}) {
  const [message,setMessage]=useState("");
  return <div className="pub-links"><button onClick={async()=>{try{await navigator.clipboard.writeText(window.location.href.split("#")[0]);setMessage("Article link copied.");}catch{setMessage("Copy the address from your browser to share this article.");}}}>Copy article URL</button>
  <a href={"mailto:?subject="+encodeURIComponent(title)} onClick={e=>{e.currentTarget.href="mailto:?subject="+encodeURIComponent(title)+"&body="+encodeURIComponent(location.href.split("#")[0]);}}>Share by email</a><span role="status">{message}</span></div>;
}
