export default function NotFound() {
  return (
    <main className="not-found">
      <section className="not-found__content" aria-labelledby="not-found-title">
        <p className="not-found__code" aria-hidden="true">
          404
        </p>
        <div className="not-found__message">
          <h1 id="not-found-title">페이지를 찾을 수 없어요.</h1>
          <p>주소가 변경되었거나 존재하지 않는 페이지예요.</p>
          <a href="/">홈으로 이동</a>
        </div>
      </section>
    </main>
  );
}
