"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
type Book={id:string;title:string;author:string;category:string;description:string;cover_url:string|null;pdf_path:string;created_at:string};
export default function Home(){
 const [books,setBooks]=useState<Book[]>([]),[q,setQ]=useState(""),[loading,setLoading]=useState(true),[error,setError]=useState("");
 useEffect(()=>{(async()=>{try{const {data,error}=await supabase().from("books").select("*").order("created_at",{ascending:false});if(error)throw error;setBooks(data||[])}catch(e){setError(e instanceof Error?e.message:"Could not load library")}finally{setLoading(false)}})()},[]);
 const filtered=useMemo(()=>books.filter(b=>(b.title+" "+b.author+" "+b.category+" "+b.description).toLowerCase().includes(q.toLowerCase())),[books,q]);
 return <><header className="wrap nav"><Link className="logo" href="/">BOOK<span>WISE.</span></Link><nav className="navlinks"><a className="hide" href="#library">Library</a><Link className="btn light" href="/login">Admin sign in</Link></nav></header>
 <main className="wrap"><section className="hero"><div className="eyebrow">A library for curious minds</div><h1>Read less.<br/>Learn more.</h1><p>Discover clear, practical summaries of powerful books. Explore new ideas, build better habits and keep learning — for free.</p><input className="search" placeholder="Search books, authors or topics..." value={q} onChange={e=>setQ(e.target.value)}/></section>
 <div className="sectionhead" id="library"><div><div className="eyebrow">Explore the collection</div><h2>Book summaries</h2></div><span className="small">{filtered.length} {filtered.length===1?"book":"books"}</span></div>
 {loading?<div className="empty">Loading the library…</div>:error?<div className="notice danger">{error}. Check your Supabase setup.</div>:filtered.length===0?<div className="empty">{books.length===0?"The library is ready for its first book. New summaries will appear here.":"No books match your search."}</div>:<div className="grid">{filtered.map(b=><article className="book" key={b.id}><div className="cover">{b.cover_url?<img src={b.cover_url} alt={b.title+" cover"}/>:<div className="coverword">{b.title}</div>}</div><div className="bookbody"><div className="tag">{b.category||"Book summary"}</div><h3>{b.title}</h3><div className="small">By {b.author||"Unknown author"}</div><p>{b.description}</p><div className="bookfoot"><Link className="btn" href={`/book/${b.id}`}>Read summary →</Link><span className="small">PDF</span></div></div></article>)}</div>}</main>
 <footer><div className="wrap topline"><div><div className="logo" style={{color:"white"}}>BOOK<span>WISE.</span></div><p>Ideas worth keeping. Knowledge for everyone.</p></div><div>Free educational summaries · Respect copyright</div></div></footer></>;
}
