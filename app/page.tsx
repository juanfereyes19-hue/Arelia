export default function Home() {

  return (

    <main

      style={{

        background: "#ffffff",

        minHeight: "100vh",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        flexDirection: "column",

        fontFamily: "Georgia, serif",

      }}

    >

      <h1

        style={{

          fontSize: "72px",

          color: "#C8A95B",

          letterSpacing: "8px",

          marginBottom: "20px",

        }}

      >

        ARELIA

      </h1>

      <p

        style={{

          fontSize: "22px",

          color: "#555",

          marginBottom: "40px",

        }}

      >

        Elegancia que trasciende el tiempo.

      </p>

      <button

        style={{

          background: "#C8A95B",

          color: "white",

          border: "none",

          padding: "18px 45px",

          fontSize: "18px",

          borderRadius: "40px",

          cursor: "pointer",

        }}

      >

        Explorar colección

      </button>

    </main>

  );

}