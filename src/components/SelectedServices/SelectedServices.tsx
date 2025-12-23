"use client";

import React from "react";
import { SelectedService } from "@/types";
import styles from "./SelectedServices.module.scss";

interface SelectedServicesProps {
  selectedServices: SelectedService[];
  onRemoveService: (serviceId: number) => void;
  onClearAll: () => void;
}

const SelectedServices: React.FC<SelectedServicesProps> = ({
  selectedServices,
  onRemoveService,
  onClearAll,
}) => {
  const totalAmount = selectedServices.reduce(
    (sum, service) => sum + service.price * service.quantity,
    0
  );

  if (selectedServices.length === 0) {
    return (
      <div className={styles.selectedServices}>
        <h2 className={styles.title}>Выбранные услуги</h2>
        <div className={styles.emptyState}>
          <p>Дополнительные услуги не выбраны</p>
          <p className={styles.hint}>Добавьте услуги из списка выше</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.selectedServices}>
      <div className={styles.header}>
        <h2 className={styles.title}>Выбранные услуги</h2>
        <button
          className={styles.clearButton}
          onClick={onClearAll}
          aria-label="Очистить все"
        >
          Очистить всё
        </button>
      </div>

      <ul className={styles.list}>
        {selectedServices.map((service) => (
          <li key={service.id} className={styles.listItem}>
            <div className={styles.serviceInfo}>
              <span className={styles.serviceName}>{service.name}</span>
              <span className={styles.servicePrice}>
                {service.price.toLocaleString()} ₽ × {service.quantity}
              </span>
            </div>
            <button
              className={styles.removeButton}
              onClick={() => onRemoveService(service.id)}
              aria-label={`Удалить ${service.name}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.total}>
        <div className={styles.totalLabel}>Итого:</div>
        <div className={styles.totalAmount}>
          {totalAmount.toLocaleString()} ₽
        </div>
      </div>

      <button
        className={styles.orderButton}
        onClick={() => alert("Заказ оформлен! (это демо)")}
        aria-label="Оформить заказ"
      >
        Оформить заказ
      </button>
    </div>
  );
};

export default SelectedServices;
