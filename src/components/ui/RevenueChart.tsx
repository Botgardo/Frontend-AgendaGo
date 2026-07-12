import { useState } from "react";


type RevenueChartProps = {
    data?: number[]; // valores en K por mes
    labels?: string[]
}

export default function RevenueChart({
    data = [22, 26, 21, 30, 34, 29, 38, 41, 36, 44, 39, 47],
    labels = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
}: RevenueChartProps) {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const w = 720, h = 260, pad = 14;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min;
    const stepX = (w - pad * 2) / (11);

    const yFor = (v: number) => {
        if (range === 0) {
            return h / 2
        }
        return h - pad - ((v - min) / (max - min)) * (h - pad * 2);
    }
    const pts = data.map((v, i): [number, number] => [pad + i * stepX, yFor(v)]);

    const smoothPath = (points: [number, number][]) => {
        let d = `M ${points[0][0]} ${points[0][1]}`;
        for (let i = 0; i < points.length - 1; i++) {
            const [x0, y0] = points[i];
            const [x1, y1] = points[i + 1];
            const mx = (x0 + x1) / 2;
            d += ` C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}`;
        }
        return d;
    };

    const linePath = pts.length > 1
        ? (range === 0
            ? `M ${pts[0][0]} ${pts[0][1] - 0.5} L ${pts[pts.length - 1][0]} ${pts[pts.length - 1][1] + 0.5}`
            : smoothPath(pts))
        : "";
    const areaPath = `${linePath} L ${pts[pts.length - 1][0]} ${h} L ${pts[0][0]} ${h} Z`;

    console.log("linePath:", linePath);
    console.log("pts:", pts);

    return (
        <div className="chart-wrap relative">
            <svg viewBox="0 0 720 260" width="100%" height="100%" preserveAspectRatio="none" id="revenueSvg">

                <svg id="revenueSvg" viewBox={`0 0 ${w} ${h}`} width="100%" height={h}>
                    <defs>
                        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="var(--color-purple-bright)" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="var(--color-purple-bright)" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="var(--color-purple-soft)" />
                            <stop offset="100%" stopColor="var(--color-lavender)" />
                        </linearGradient>
                    </defs>

                    <g stroke="color-mix(in oklch, var(--color-white) 6%, transparent)" strokeWidth="1">
                        {[0, 1, 2, 3].map((i) => (
                            <line
                                key={i}
                                x1="0"
                                y1={((h - pad * 2) / 3) * i + pad}
                                x2={w}
                                y2={((h - pad * 2) / 3) * i + pad}
                            />
                        ))}
                    </g>

                    <path d={areaPath} fill="url(#areaGrad)" stroke="none" />
                    <path d={linePath} fill="none" stroke="url(#lineGrad)" strokeWidth="3" strokeLinecap="round" />

                    {pts.map((p, i) => (
                        <PointMonth key={i} x={p[0]} y={p[1]} isSelected={selectedIndex === i} onClick={() => setSelectedIndex(selectedIndex === i ? null : i)} />
                    ))}
                </svg>
            </svg>

            {selectedIndex !== null && (
                <div
                    style={{
                        position: "absolute",
                        left: `${(pts[selectedIndex][0] / w) * 100}%`,
                        top: `${(pts[selectedIndex][1] / h) * 100}%`,
                        transform: "translate(-50%, -130%)",
                    }}
                    className="chart-tooltip"
                >
                    <div className="chart-tooltip-label">{labels[selectedIndex]}</div>
                    <div className="chart-tooltip-value">${data[selectedIndex]}K</div>
                </div>
            )}

        </div>
    );
}

type PointProps = {
    x: number;
    y: number;
    isSelected: boolean;
    onClick?: () => void;
}

function PointMonth({ x, y, isSelected, onClick }: PointProps) {
    return (
        <circle
            cx={x}
            cy={y}
            r={isSelected ? 6 : 4}
            fill="var(--color-dark)"
            stroke="var(--color-purple-soft)"
            strokeWidth="2.5"
            className="cursor-pointer"
            onClick={onClick}
        />
    )
}