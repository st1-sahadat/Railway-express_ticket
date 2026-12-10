import BookingSection from "@/components/home/BookingSection"
import HowItWorks from "@/components/home/HowItWorks"
import Newsletter from "@/components/home/Newsletter"
import PopularRoutes from "@/components/home/PopularRoutes"
import Stats from "@/components/home/Stats"
import WhyChooseUs from "@/components/home/WhyChooseUs"
import PassengerForm from "@/components/home/PassengerForm"
import type { ITrain } from "@/types/home"

export default function Page() {
  return (
    <>
      <BookingSection>
        <Stats />
        <WhyChooseUs />
        <PopularRoutes />
      </BookingSection>
      <HowItWorks />
      <Newsletter />
      <PassengerForm train={null} />
    </>
  )
}
