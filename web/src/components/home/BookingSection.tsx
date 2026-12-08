"use client"
import { useState, type ReactNode } from "react"
import Hero from "@/components/home/Hero"
import TrainSchedule from "@/components/home/TrainSchedule"
import type { ISearchQuery } from "@/types/home"

export default function BookingSection({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState<ISearchQuery | null>(null)

  return (
    <>
      <Hero onSearch={setSearch} />
      {children}
      <TrainSchedule search={search} />
    </>
  )
}
