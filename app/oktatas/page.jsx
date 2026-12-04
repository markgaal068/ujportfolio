import OktatasOverview from "@/components/OktatasOverview";
import { allCourses } from "@/lib/courses";
import { countMaterials } from "@/lib/materials";

export const metadata = {
    title: "Oktatás",
};

const Oktatas = () => {
    const materialCounts = Object.fromEntries(allCourses.map((c) => [c.slug, countMaterials(c.slug)]));
    return <OktatasOverview materialCounts={materialCounts} />;
};

export default Oktatas;
