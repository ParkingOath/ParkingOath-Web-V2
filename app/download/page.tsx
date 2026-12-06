import type { Metadata } from "next";
import Link from "next/link";

import { AppStoreButtons } from "@/components/AppStoreButtons";
import { Container } from "@/components/Container";
import { Footer } from "@/components/Footer";
import { H1, H2 } from "@/components/Headers";
import { Navbar } from "@/components/Navbar";
import { Text } from "@/components/Text";

export const metadata: Metadata = {
    title: "Get the App | ParkingOath",
    description:
        "Download ParkingOath on the App Store or Google Play. Find a verified park near you right now, or list your driveway and start earning.",
};

export default function DownloadPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />
            <main className="flex-grow">
                <section className="bg-white">
                    <Container className="py-20 sm:py-28">
                        <div className="mx-auto max-w-3xl space-y-6 text-center">
                            <div className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-600">
                                Now live in Sydney
                            </div>
                            <H1>Get the ParkingOath app</H1>
                            <Text size="lg" className="text-slate-600">
                                Find a verified park near you, right now. Or list your driveway, garage or
                                carport and get paid when each booking completes. One free app for drivers
                                and hosts.
                            </Text>
                            <AppStoreButtons align="center" className="pt-2" />
                        </div>
                    </Container>
                </section>

                <section>
                    <Container className="py-16 lg:py-20">
                        <div className="grid gap-8 md:grid-cols-2">
                            <div className="rounded-3xl bg-white p-8 shadow-sm">
                                <H2 className="text-2xl sm:text-3xl">For drivers</H2>
                                <ol className="mt-6 list-decimal space-y-3 pl-5 text-slate-600">
                                    <li>Download the app and sign in with your mobile number.</li>
                                    <li>Verify your identity once, then add your car.</li>
                                    <li>Search or ask by voice, pick a space and book in seconds.</li>
                                </ol>
                                <Link href="/drivers" className="mt-6 inline-block font-semibold text-brand hover:underline">
                                    How it works for drivers
                                </Link>
                            </div>
                            <div className="rounded-3xl bg-white p-8 shadow-sm">
                                <H2 className="text-2xl sm:text-3xl">For hosts</H2>
                                <ol className="mt-6 list-decimal space-y-3 pl-5 text-slate-600">
                                    <li>Download the app and sign in with your mobile number.</li>
                                    <li>Add your space, photos, price and hours. It takes about four minutes.</li>
                                    <li>Set up payouts to your bank and start taking bookings.</li>
                                </ol>
                                <Text className="mt-4 text-sm text-slate-500">
                                    Referred by an Ambassador? Open their link on your phone first, or enter their
                                    referral code when you add your space.
                                </Text>
                                <Link href="/hosts" className="mt-4 inline-block font-semibold text-brand hover:underline">
                                    How it works for hosts
                                </Link>
                            </div>
                        </div>
                        <Text className="mt-10 text-center text-slate-600">
                            Need a hand?{" "}
                            <Link href="/contact" className="font-semibold text-brand hover:underline">
                                Contact our team
                            </Link>
                            .
                        </Text>
                    </Container>
                </section>
            </main>
            <Footer />
        </div>
    );
}
