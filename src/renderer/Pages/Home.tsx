function Home() {
  return (
    <div>
      <h1>Hello from Electron + React!</h1>
      <p>
        This app is using Chrome (v{window.versions.chrome()}),
        Node.js (v{window.versions.node()}),
        and Electron (v{window.versions.electron()})
      </p>
    </div>
  );
}

export default Home;
