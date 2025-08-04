package com.nantestone.mapper;

import com.nantestone.entity.BorrowRecord;
import org.apache.ibatis.annotations.*;

import java.util.List;

@Mapper
public interface BorrowMapper {

    // 分页查询
//    @Select("SELECT * FROM t_lender ORDER BY time DESC LIMIT #{offset}, #{size}")
    @Select("SELECT * FROM t_lender  LIMIT #{offset}, #{size}")
    List<BorrowRecord> selectPage(@Param("offset") int offset, @Param("size") int size);

    // 总数统计
    @Select("SELECT COUNT(*) FROM t_lender")
    int count();

    // 关键字搜索
//    @Select("SELECT * FROM t_lender WHERE bookname LIKE CONCAT('%',#{keyword},'%') OR lender LIKE CONCAT('%', #{keyword}, '%') ORDER BY time DESC LIMIT #{offset}, #{size}")
    @Select("SELECT * FROM t_lender WHERE bookname LIKE CONCAT('%',#{keyword},'%') OR lender LIKE CONCAT('%', #{keyword}, '%')  LIMIT #{offset}, #{size}")
    List<BorrowRecord> searchByKeyword(@Param("keyword") String keyword, @Param("offset") int offset, @Param("size") int size);

    // 关键字搜索总数
    @Select("SELECT COUNT(*) FROM t_lender WHERE bookname LIKE CONCAT('%', #{keyword}, '%') OR lender LIKE CONCAT('%', #{keyword}, '%')")
    int countByKeyword(@Param("keyword") String keyword);

    // 更新归还状态

    // 增加图书库存
    @Update("UPDATE t_book SET bookamount = bookamount + 1 WHERE id = #{bookId}")
    int increaseBookAmount(@Param("bookId") Integer bookId);

    // 检查图书库存
    @Select("SELECT bookamount FROM t_book WHERE id = #{bookId}")
    Integer checkBookAvailability(@Param("bookId")  Integer bookId);

    // 添加借阅记录
    @Insert("INSERT INTO t_lender(bookname, bookauthor, bookprice, bookamount, booktype,lender,mobile,money,time,bookid) "+
            "VALUES(#{bookName}, #{bookAuthor} ,#{bookPrice}, #{bookAmount}, #{bookType}, #{lender}, #{mobile}, #{money}, #{time}, #{bookId})")
    @Options(useGeneratedKeys = true, keyProperty = "id")
    int insertBorrowRecord(BorrowRecord record);

    // 减少图书库存
    @Update("UPDATE t_book SET bookamount = bookamount - 1 WHERE id =#{bookId}")
    int decreaseBookAmount(@Param("bookId") Integer bookId);

    // 根据ID获取借阅记录
    @Select("SELECT * FROM t_lender WHERE id = #{id}")
    BorrowRecord selectById(@Param("id") Integer id);


    // 新增的删除借阅记录的方法
    @Delete("DELETE FROM t_lender WHERE id = #{id}")
    int deleteBorrowRecord(@Param("id")  Integer id);
}
