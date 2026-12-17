export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 py-12 text-center text-neutral-500">
      <div className="flex flex-col items-center gap-5">
        <div className="flex flex-col gap-1.5 text-sm">
          <h1 className="font-medium">이 사이트는 이전되었습니다.</h1>
          <p>방문해주셔서 감사합니다.</p>
        </div>
        <a
          className="underline! text-xs underline-offset-4 transition-colors hover:text-neutral-700! focus-visible:outline-offset-4"
          href="mailto:ths@wlals.im"
        >
          ths@wlals.im
        </a>
      </div>
    </main>
  );
}
