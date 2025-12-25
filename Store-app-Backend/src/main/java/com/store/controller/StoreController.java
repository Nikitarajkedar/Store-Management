package com.store.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.store.entity.Store;
import com.store.service.StoreService;



@RestController
@CrossOrigin
public class StoreController {
	@Autowired
	StoreService ss;
	
	@PostMapping(value = "/store")
	public Store addData(@RequestBody Store s) {
			
		Store store= ss.saveData(s);
		
		return store;
	}
	
	@GetMapping(value = "/store")
	public List<Store> getData() {
			
		List<Store> store= ss.getData();
		
		
		return store;
	}
	@GetMapping(value = "/store/{id}")
	public Store getDataSingle(@PathVariable int id) {
			
		Store store= ss.getDataSingle(id);
		if(store==null) {
			System.out.println("id is invalid");
			}
		
		return store;
	}
	
	@DeleteMapping(value = "/store/{id}")
	public String deleteData(@PathVariable int id) {
		
	String msg= ss.deleteData(id);
	
		
		return msg;
	}
	
	@PutMapping(value="/store/{id}")
	public Store updateData(@PathVariable int id,@RequestBody Store store )
	{
		
		Store upStore=ss.updateData(id,store);
		if(upStore==null) {
			System.out.println("id is invalid");
		}
		return null;
	}
}

