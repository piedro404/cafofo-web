import icon from "@/assets/brand/cafofo-icon-24.png";

export function App() {
    return (
        <main className="bg-highlight text-outline flex min-h-screen flex-col items-center justify-center gap-8">
            <img src={icon} alt="Cafofo logo" className="size-48" />
            <h1 className="font-pixel text-roof text-4xl">cafofo</h1>
            <p className="font-pixel text-xs opacity-70">
                your virtual office, in your own cafofo
            </p>
        </main>
    );
}
