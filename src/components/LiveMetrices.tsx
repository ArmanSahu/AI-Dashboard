import { Clock } from "../icons/Clock"
import { Metric } from "./Metric"


export const LiveMetrices = () => {
    return <div className="flex flex-col gap-4">
        <p className="text-xl font-semibold">Live Metrices</p>
        <div className="flex justify-between">
            <Metric icon={<Clock size="lg" />} heading="5.2 sec" subheading="Elapsed" />
            <Metric icon={<Clock size="lg" />} heading="5.2" subheading="Elapsed" />
            <Metric icon={<Clock size="lg" />} heading="5.2" subheading="Elapsed" />
        </div>
    </div>
}