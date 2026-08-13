"use client";

import { useEffect, useState } from "react";
import styles from "./LoopTypingText.module.css";

type Props={text:string;speed:number;holdMs:number;className?:string;as?:"h2"|"p"};
export function LoopTypingText({text,speed,holdMs,className,as="p"}:Props){
  const [mounted,setMounted]=useState(false),[value,setValue]=useState(text),[complete,setComplete]=useState(true);
  useEffect(()=>setMounted(true),[]);
  useEffect(()=>{if(!mounted)return;let timer:number,index=0,cancelled=false;const type=()=>{if(cancelled)return;if(index===0){setValue("");setComplete(false)}if(index<text.length){index++;setValue(text.slice(0,index));timer=window.setTimeout(type,speed)}else{setComplete(true);timer=window.setTimeout(()=>{index=0;type()},holdMs)}};timer=window.setTimeout(type,250);return()=>{cancelled=true;clearTimeout(timer)}},[mounted,text,speed,holdMs]);
  const Tag=as;return <Tag className={`${styles.root} ${as==="h2"?styles.heading:styles.paragraph} ${className??""}`}><span className={styles.typed}>{value}<i aria-hidden="true" className={complete?styles.complete:styles.cursor}/></span></Tag>;
}
