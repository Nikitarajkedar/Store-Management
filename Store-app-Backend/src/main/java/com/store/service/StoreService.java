package com.store.service;

import java.util.List;

import com.store.entity.Store;

public interface StoreService {

	Store saveData(Store s);

	List<Store> getData();

	String deleteData(int id);

	Store getDataSingle(int id);

	Store updateData(int id, Store store);

}
