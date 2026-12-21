import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "@holakirr/snow-ui";
import { StagePath } from "./blocks/StagePath/StagePath";
import { OrderSummary } from "./blocks/OrderSummary/OrderSummary";
import { UsageMeters } from "./blocks/UsageMeters/UsageMeters";
import "./style.css";

const stages = ["Lead", "Proposal", "Won"];
function App() {
	const [step, move] = useState(1);
	const [seats, setSeats] = useState(8);
	const [dark, toggle] = useState(false);
	return (
		<main
			data-theme={dark ? "dark" : "light"}
			className="min-h-screen bg-background-1 text-black p-4 sm:p-10"
		>
			<div className="mx-auto max-w-4xl grid gap-6">
				<header className="flex flex-wrap justify-between items-center gap-3">
					<div>
						<p className="text-14">Snow UI Pro / React 19</p>
						<h1 className="text-2xl font-semibold">Three blocks to try</h1>
					</div>
					<Button onClick={() => toggle(!dark)}>
						{dark ? "Light mode" : "Dark mode"}
					</Button>
				</header>
				<section className="min-w-0 bg-background-2 rounded-16 p-4 sm:p-6">
					<h2 className="font-semibold mb-3">CRM · Studio West</h2>
					<StagePath
						label="Deal stage"
						steps={stages.map((label, i) => ({
							label,
							id: label,
							state: i === step ? "current" : i < step ? "done" : "upcoming",
						}))}
						onStepSelect={(id) => move(stages.indexOf(id))}
					/>
					<p className="mt-4 text-14" aria-live="polite">
						{step === 2 ? "Won $1,800" : stages[step] + " · $1,800 open"}
					</p>
				</section>
				<div className="grid gap-6 md:grid-cols-2">
					<div className="min-w-0 bg-background-2 rounded-16 p-4 sm:p-6">
						<OrderSummary
							title="Store · Order #1084"
							currency="USD"
							locale="en-US"
							lines={[
								{ id: "item", label: "Canvas tote × 2", amount: 5600 },
								{
									id: "discount",
									label: "Discount",
									kind: "discount",
									amount: -600,
								},
								{ id: "shipping", label: "Shipping", kind: "fee", amount: 400 },
								{ id: "total", label: "Total", kind: "total", amount: 5400 },
							]}
						/>
					</div>
					<div className="min-w-0 bg-background-2 rounded-16 p-4 sm:p-6">
						<UsageMeters
							title="SaaS · Team plan"
							meters={[
								{ id: "seats", label: "Seats", used: seats, limit: 10 },
								{ id: "projects", label: "Projects", used: 4, limit: 12 },
							]}
						/>
						<div className="mt-4 flex flex-wrap gap-2">
							<Button onClick={() => setSeats((n) => n + 1)}>Add seat</Button>
							<Button variant="borderless" onClick={() => setSeats(8)}>
								Reset
							</Button>
						</div>
					</div>
				</div>
				<footer className="text-14">
					<a href="https://pro.snow-ui.holakirr.com/#via-sampler" className="underline">
						Explore all Snow UI Pro blocks and templates →
					</a>
				</footer>
			</div>
		</main>
	);
}
createRoot(document.getElementById("root")!).render(<App />);
