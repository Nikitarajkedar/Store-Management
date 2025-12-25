package com.store.rept;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.store.entity.Store;

@Repository
public interface StoreRepo extends JpaRepository<Store, Integer> {

}
