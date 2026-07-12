export default function FormError({ error }: { error?: string[] }) {
    if (!error) return null;


    return error.map((err, index) => (
        <div key={index} className="block text-[#F87171] text-[0.7rem] mt-1">
            {err}
        </div>
    ));
}