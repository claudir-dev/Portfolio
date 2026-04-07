'use client'
import Image from "next/image"
import Navbar from "@/components/navbar"
import { useState } from "react"
  export default function home () {

    return (
      <div className="h-screen overflow-y-auto">
        <Navbar></Navbar>
      </div>
    )
  }