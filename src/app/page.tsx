"use client";

import { useState } from "react";
import { Service, SelectedService } from "@/types";
import { mockServices } from "@/data/mockServices";
import ServicesList from "@/components/ServicesList/ServicesList";
import SelectedServices from "@/components/SelectedServices/SelectedServices";

export default function Home() {
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>(
    []
  );

  const handleAddService = (service: Service) => {
    setSelectedServices((prev) => {
      const existingService = prev.find((item) => item.id === service.id);

      if (existingService) {
        return prev.map((item) =>
          item.id === service.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...service, quantity: 1 }];
      }
    });
  };

  const handleRemoveService = (serviceId: number) => {
    setSelectedServices((prev) =>
      prev.filter((service) => service.id !== serviceId)
    );
  };

  const handleClearAll = () => {
    setSelectedServices([]);
  };

  return (
    <>
      <header
        style={{
          marginBottom: "32px",
          paddingBottom: "16px",
          borderBottom: "2px solid #1a73e8",
        }}
      >
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 700,
            marginBottom: "8px",
            color: "#1a73e8",
          }}
        >
          Дополнительные услуги для авиапассажиров
        </h1>
        <p style={{ color: "#5f6368" }}>
          Выберите дополнительные услуги для вашего путешествия
        </p>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 350px",
          gap: "32px",
        }}
      >
        <ServicesList
          services={mockServices}
          selectedServices={selectedServices}
          onAddService={handleAddService}
        />

        <SelectedServices
          selectedServices={selectedServices}
          onRemoveService={handleRemoveService}
          onClearAll={handleClearAll}
        />
      </div>

      <footer
        style={{
          marginTop: "48px",
          paddingTop: "16px",
          borderTop: "1px solid #dadce0",
          textAlign: "center",
          color: "#5f6368",
          fontSize: "0.9rem",
        }}
      >
        <p>MVP сервиса дополнительных услуг для авиапассажиров</p>
      </footer>
    </>
  );
}
