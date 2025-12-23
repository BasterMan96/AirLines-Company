"use client";

import React from "react";
import { Service, SelectedService } from "@/types";
import ServiceItem from "../ServiceItem/ServiceItem";
import styles from "./ServicesList.module.scss";

interface ServicesListProps {
  services: Service[];
  selectedServices: SelectedService[];
  onAddService: (service: Service) => void;
}

const ServicesList: React.FC<ServicesListProps> = ({
  services,
  selectedServices,
  onAddService,
}) => {
  const isServiceSelected = (serviceId: number) => {
    return selectedServices.some((item) => item.id === serviceId);
  };

  const handleAddService = (service: Service) => {
    if (!isServiceSelected(service.id)) {
      onAddService(service);
    }
  };

  return (
    <div className={styles.servicesList}>
      <h2 className={styles.title}>Дополнительные услуги</h2>
      <div className={styles.grid}>
        {services.map((service) => (
          <ServiceItem
            key={service.id}
            service={service}
            onAdd={() => handleAddService(service)}
          />
        ))}
      </div>
    </div>
  );
};

export default ServicesList;
