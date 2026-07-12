type Stat = {
    label: string;
    number: string;
};

type HeroCardProps = {
    title: string;
    subtitle: string;
    stats: Stat[];
};

export default function HeroCard({ title, subtitle, stats }: HeroCardProps) {
    return (
        <div className="hero-card">
            <div className="hero-top">
                <div>
                    <div className="hero-title">{title}</div>
                    <div className="hero-sub">{subtitle}</div>
                </div>
            </div>
            <div className="hero-stats">
                {stats.map((stat) => (
                    <div className="hero-stat text-center" key={stat.label}>
                        <div className="num ">{stat.number}</div>
                        <div className="lbl">{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}