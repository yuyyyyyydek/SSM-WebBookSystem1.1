package com.nantestone.service.Impl;

import com.nantestone.entity.Book;
import com.nantestone.mapper.BookMapper;
import com.nantestone.service.BookService;
import com.nantestone.util.PageResult;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
public class BookServiceImpl implements BookService {

    @Autowired
    private BookMapper bookMapper;

    @Override
    public PageResult<Book> findByPage(int pageNo, int pageSize) {
        int start = (pageNo - 1) * pageSize;
        List<Book> books = bookMapper.findByPage(start, pageSize);
        int total = bookMapper.count();
        return new PageResult<>(total, books);
    }

    @Override
    public PageResult<Book> searchBooksByName(String name, int pageNo, int pageSize) {
        int start = (pageNo - 1) * pageSize;
        List<Book> books = bookMapper.searchBooksByName(name, start, pageSize);
        int total = bookMapper.countByName(name);
        return new PageResult<>(total, books);
    }

    @Override
    @Transactional
    public boolean deleteBook(Integer id) {

        try{
            // 1. 先检查图书是否存在
            Book book = bookMapper.selectById(id);
            if(book == null){
                return false;
            }

            // 2. 执行删除操作
            int result = bookMapper.deleteById(id);

            // 3. 返回操作结果( 影响行数大于0表示成功 )
            return result > 0;
        } catch(Exception e){
            // 记录错误日志
            System.err.println("删除图书失败, ID:" +id + ", 错误: " + e.getMessage());
            throw e;// 抛出异常让事务回滚
        }
    }

    @Override
    public boolean updateBook(Book book) {
        try{
            // 1. 验证必要手段
            if(book == null || book.getId() == null || book.getBookName() == null || book.getBookName().trim().isEmpty()){
                return false;
            }

            // 2. 检查图书是否存在
            Book existingBook = bookMapper.selectById(book.getId());
            if(existingBook == null){
                return false;
            }

            // 3. 执行更新操作
            int result = bookMapper.updateBook(book);

            // 4. 返回操作结果

            return result > 0;
        } catch(Exception e){
            // 记录错误日志
            System.err.println("更新图书失败, ID:" + book.getId() + ", 错误: "  + e.getMessage());
            throw e; // 抛出异常让事务回滚
        }

    }

@Override
public Book getBookById(Integer id) throws Exception {
    try {
        Book book = bookMapper.selectById(id);
        if (book == null) {
            log.warn("图书不存在, ID: {}", id);
        }
        return book;
    } catch (Exception e) {
        log.error("查询图书失败, ID: {}", id, e);
        throw new Exception("数据库查询失败", e);
    }
}


// 新增图书
    public boolean addBook(Book book){
        try{
            // 执行插入
            int result = bookMapper.insert(book);
            return result > 0;
        } catch (Exception e) {
            log.error("添加图书失败", e);
            throw new RuntimeException("添加图书失败", e);
        }
    }

    // 查询是否已经存在同名同作者的图书
    public boolean bookExists(String bookName, String bookAuthor){
        // 查询是否已存在有同名同作者的图书
        return bookMapper.countByNameAndAuthor(bookName, bookAuthor) > 0;
    }



}