function Home() {
  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>Welcome to Homepage</h1>

      <p>Click the button below to continue.</p>

      <button
        onClick={() => alert("Welcome Anamika!")}
        style={{
          backgroundColor: "#4F46E5",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "6px",
        }}
      >
        Click Here
      </button>
    </div>
  );
}

export default Home;