package com.store.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.store.entity.Store;
import com.store.rept.StoreRepo;

@Service
public class StoreServiceImpl implements StoreService {
    @Autowired
	StoreRepo sr;
	
	@Override
	public Store saveData(Store s) {
		Store saveData = sr.save(s);
		System.out.println(saveData);
		return saveData;
	}

	@Override
	public List<Store> getData() {
		       List<Store> findAllStore = sr.findAll();
		return findAllStore;
	}

	@Override
	public String deleteData(int id) {
		String msg;
		if(sr.existsById(id))  {
			sr.deleteById(id);
			msg="Data deleted";
		} 
		msg="Id is invalid";
	
		return msg;
	}

	@Override
	public Store getDataSingle(int id) {
		Store findById=null;
		if(sr.existsById(id))  {
      findById = sr.findById(id).get();
		}
		
		return findById;
	}

	@Override
	public Store updateData(int id, Store store) {
	Store dbstore=null;
		if(sr.existsById(id)) {
	    store.setId(id);
	   dbstore = sr.save(store);
	     
	}
		return dbstore;
	}

	
}
