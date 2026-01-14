
export function Label({ name }: { name: string }) {
    return (
        <div
            className="grow sm:grow-0 py-1 px-3 bg-slate-200 text-black text-center rounded-lg hover:font-bold duration-300"
        >
            {name}
        </div>
    )
}