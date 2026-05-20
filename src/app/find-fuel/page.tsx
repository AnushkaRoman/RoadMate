import { PageHeader } from "@/components/common/page-header";
import { FindFuelForm } from "./find-fuel-form";

export default function FindFuelPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="Fuel & Charge Locator"
        description="Let our AI find the best fuel or charging station for you."
      />
      <div className="max-w-3xl mx-auto">
        <FindFuelForm />
      </div>
    </div>
  );
}
