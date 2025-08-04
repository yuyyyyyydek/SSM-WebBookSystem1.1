package com.nantestone.service;


import com.nantestone.entity.Book;
import com.nantestone.util.PageResult;

import java.util.List;

public interface BookService {
    PageResult<Book> findByPage(int pageNo, int pageSize);
    PageResult<Book> searchBooksByName(String name, int pageNo, int pageSize);


    /**
     * 删除图书
     * @param id 图书ID
     * @return 是否删除成功
     */
    boolean deleteBook(Integer id);

    /**
     * 更新图书信息
     * @param book 图书对象
     * @return 是否更新成功
     */
    boolean updateBook(Book book);


    Book getBookById(Integer id) throws Exception;

    // 以下2个方法是新增图书的方法，第二个方法查询是否存在重复的书
    boolean addBook(Book book);

    boolean bookExists(String bookName, String bookAuthor);




}