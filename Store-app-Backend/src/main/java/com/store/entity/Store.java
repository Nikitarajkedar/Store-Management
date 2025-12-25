package com.store.entity;

import javax.persistence.Entity;
import javax.persistence.Id;

@Entity
public class Store {
	@Id
	Integer id;
	String productName;
	Double  price;
	String   description;
	Boolean  isAvailable;
	public Integer getId() {
		return id;
	}
	public void setId(Integer id) {
		this.id = id;
	}
	public String getProductName() {
		return productName;
	}
	public void setProductName(String productName) {
		this.productName = productName;
	}
	public Double getPrice() {
		return price;
	}
	public void setPrice(Double price) {
		this.price = price;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public Boolean getIsAvailable() {
		return isAvailable;
	}
	public void setIsAvailable(Boolean isAvailable) {
		this.isAvailable = isAvailable;
	}
	public Store(Integer id, String productName, Double price, String description, Boolean isAvailable) {
		super();
		this.id = id;
		this.productName = productName;
		this.price = price;
		this.description = description;
		this.isAvailable = isAvailable;
	}
	@Override
	public String toString() {
		return "Store [id=" + id + ", productName=" + productName + ", price=" + price + ", description=" + description
				+ ", isAvailable=" + isAvailable + "]";
	}
	public Store() {
		super();
		// TODO Auto-generated constructor stub
	}

}
