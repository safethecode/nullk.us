export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 py-12 text-center text-neutral-500">
      <div className="flex flex-col items-center gap-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-medium text-base">이 사이트는 이전되었습니다.</h1>
          <p lang="en">This site has moved.</p>
        </div>
        <a
          className="underline! text-sm underline-offset-4 transition-colors hover:text-neutral-700! focus-visible:outline-offset-4"
          href="mailto:ths@wlals.im"
        >
          ths@wlals.im
        </a>
      </div>
    </main>
  );
}
