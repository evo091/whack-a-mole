import WhackAMole from "./WhackAMole/WhackAMole";

export default function Holes({ mole, holes }) {
    return (
        <section className="holes" id="holes">
            <ul>
                {holes?.map((showMole, i) => (
                    <WhackAMole key={i} showMole={showMole} mole={mole} />
                ))}
            </ul>
        </section>
    );
}
            