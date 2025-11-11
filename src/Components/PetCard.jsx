import React from "react";

const PetCard = ({ pet }) => {
  return (
    <div
      style={{
        width: "250px",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        margin: "15px",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        backgroundColor: "#fff",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.03)";
        e.currentTarget.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.1)";
      }}
    >
      {/* Image */}
      <img
        src={pet.image || "https://via.placeholder.com/250x200?text=Pet+Image"}
        alt={pet.name}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
        }}
      />

      {/* Card Content */}
      <div style={{ padding: "15px", textAlign: "left" }}>
        <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>{pet.name}</h3>
        <p style={{ margin: "2px 0", color: "#666", fontSize: "14px" }}>
          {pet.species} • {pet.breed}
        </p>
        <p style={{ margin: "2px 0", fontSize: "14px", color: "#777" }}>
          Age: <b>{pet.age}</b>
        </p>
        <p style={{ margin: "8px 0", color: "#e67e22", fontWeight: "bold" }}>
          💲{pet.price}
        </p>
        {pet.seller && (
          <p
            style={{
              fontSize: "13px",
              color: "#888",
              marginTop: "10px",
            }}
          >
            Seller: {pet.seller.name}
          </p>
        )}
      </div>
    </div>
  );
};

export default PetCard;
