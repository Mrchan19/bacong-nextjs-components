import Header from "@/components/Header"
import ProfileCard from "@/components/ProfileCard"
import SkillsList from "@/components/SkillsList"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-2xl w-full space-y-8">
          <ProfileCard />
          <SkillsList />
        </div>
      </div>
      <Footer />
    </main>
  )
}
