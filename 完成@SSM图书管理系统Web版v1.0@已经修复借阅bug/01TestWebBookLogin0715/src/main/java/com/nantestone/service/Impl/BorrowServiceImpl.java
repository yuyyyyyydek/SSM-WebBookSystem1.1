package com.nantestone.service.Impl;


import com.nantestone.common.Result;
import com.nantestone.entity.Book;
import com.nantestone.entity.BorrowRecord;
import com.nantestone.mapper.BookMapper;
import com.nantestone.mapper.BorrowMapper;
import com.nantestone.service.BorrowService;
import com.nantestone.util.PageResult;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;

@Slf4j
@Service
public class BorrowServiceImpl implements BorrowService {

    @Autowired
    private BorrowMapper borrowMapper;

    @Autowired
    private BookMapper bookMapper;


    // 查询所有借阅信息
    @Override
    public PageResult<BorrowRecord> findByPage(int page, int size) {
        int offset = (page - 1) * size;
        List<BorrowRecord> records = borrowMapper.selectPage(offset, size);
        records = records != null ? records : Collections.emptyList(); // 处理空值
        int total = borrowMapper.count();
        return new PageResult<>(total, records);
    }

    // 搜索关键字借阅信息
    @Override
    public PageResult<BorrowRecord> searchBorrowRecords(String keyword, int page, int size) {
        int offset = (page - 1) * size;
        List<BorrowRecord> records = borrowMapper.searchByKeyword(keyword, offset, size);
        int total = borrowMapper.countByKeyword(keyword);
        return new PageResult<>(total, records);
    }

// 归还图书方法
@Override
@Transactional
public Result returnBook(Integer id, Integer bookId) {
    try {
        // 1. 验证借阅记录是否存在
        BorrowRecord record = borrowMapper.selectById(id);
        if (record == null) {
            log.warn("借阅记录不存在, ID: {}", id);
            return Result.error("借阅记录不存在");
        }

        // 2. 根据图书信息查找匹配的图书（不只是ID）
        Book matchingBook = bookMapper.findByBookInfo(
                record.getBookName(),
                record.getBookAuthor(),
                record.getBookType(),
                record.getBookPrice());

        if (matchingBook == null) {
            // 3. 没有匹配的图书，创建新图书
            Book newBook = new Book();
            newBook.setId(bookId); // 使用传入的bookId
            newBook.setBookName(record.getBookName());
            newBook.setBookAuthor(record.getBookAuthor());
            newBook.setBookPrice(record.getBookPrice());
            newBook.setBookAmount(1);
            newBook.setBookType(record.getBookType());

            int inserted = bookMapper.insert(newBook);
            if (inserted <= 0) {
                log.error("创建新图书失败, 图书ID: {}", bookId);
                throw new RuntimeException("创建新图书失败");
            }
            log.info("新建图书成功, 图书ID: {}", bookId);
        } else {
            // 4. 找到匹配的图书，增加库存
            int updated = borrowMapper.increaseBookAmount(matchingBook.getId());
            if (updated <= 0) {
                log.error("图书库存更新失败, 图书ID: {}", matchingBook.getId());
                throw new RuntimeException("图书库存更新失败");
            }
            log.info("图书库存增加成功, 图书ID: {}", matchingBook.getId());
        }

        // 5. 删除借阅记录
        int deleted = borrowMapper.deleteBorrowRecord(id);
        if (deleted <= 0) {
            log.error("借阅记录删除失败, ID: {}", id);
            throw new RuntimeException("借阅记录删除失败");
        }

        log.info("图书归还成功, 借阅记录ID: {}, 图书ID: {}", id, bookId);
        return Result.success("归还成功");
    } catch (Exception e) {
        log.error("归还图书失败, 借阅记录ID: {}, 图书ID: {}", id, bookId, e);
        throw new RuntimeException("归还操作失败:" + e.getMessage());
    }
}



    @Override
    @Transactional
    public Result addBorrowRecord(BorrowRecord record) {

        try{
            // 1. 检查图书库存
            Integer available = borrowMapper.checkBookAvailability(record.getBookId());
            if(available == null){
                return Result.error("图书不存在");
            }
            if(available < 1){
                return Result.error("图书库存不足");
            }

            // 2. 添加借阅记录
            int inserted = borrowMapper.insertBorrowRecord(record);

            // 3. 减少图书库存
            if(inserted > 0){
                borrowMapper.decreaseBookAmount(record.getBookId());
                return Result.success("借阅成功");
            }
            return Result.error("借阅失败");

        } catch (Exception e){
            log.error("借阅图书失败", e);
            throw new RuntimeException("借阅失败: "  + e.getMessage());
        }
    }

    @Override
    public BorrowRecord getBorrowRecordById(Integer id) {
        return borrowMapper.selectById(id);
    }
}
