import About from "@/components/About";
import { EnhancedCallToAction } from "@/components/calltoaction/beam";
import Featuer from "@/components/Featuer";
import { AccordionDemo } from "@/components/ui/accordion/accordion";
import { SplineSceneBasic } from "@/components/ui/demo";

export default function Home() {
	return (
		<main>
			<SplineSceneBasic />
			<Featuer />
			<About />
			<AccordionDemo />
			<EnhancedCallToAction />
		</main>
	);
}
