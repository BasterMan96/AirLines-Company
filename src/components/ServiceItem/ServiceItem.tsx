"use client";

import React from "react";
import { Service } from "@/types";
import styles from "./ServiceItem.module.scss";

interface ServiceItemProps {
  service: Service;
  onAdd: (service: Service) => void;
}

const ServiceItem: React.FC<ServiceItemProps> = ({ service, onAdd }) => {
  const handleAdd = () => {
    onAdd(service);
  };

  return (
    <div className={styles.serviceItem}>
      <div className={styles.content}>
        <h3 className={styles.name}>{service.name}</h3>
        <p className={styles.description}>{service.description}</p>
        <div className={styles.category}>{service.category}</div>
      </div>
      <div className={styles.actions}>
        <div className={styles.price}>{service.price.toLocaleString()} ₽</div>
        <button
          className={styles.addButton}
          onClick={handleAdd}
          aria-label={`Добавить ${service.name}`}
        >
          Добавить
        </button>
      </div>
    </div>
  );
};

export default ServiceItem;
