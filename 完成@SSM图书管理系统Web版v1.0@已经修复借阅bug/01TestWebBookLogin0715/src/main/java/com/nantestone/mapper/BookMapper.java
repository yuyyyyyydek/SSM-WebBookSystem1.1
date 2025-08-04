package com.nantestone.mapper;

import com.nantestone.entity.Book;
import org.apache.ibatis.annotations.*;

import java.math.BigDecimal;
import java.util.List;
@Mapper
public interface BookMapper {
    // 查询所有图书（分页）
    @Select("SELECT id, bookName, bookAuthor, bookPrice, bookAmount, bookType FROM t_book LIMIT #{start}, #{pageSize}")
    @Results(id="bookResultMap", value={
            @Result(property = "id", column="id", id = true),
            @Result(property="bookName", column="bookName"),
            @Result(property="bookAuthor", column="bookAuthor"),
            @Result(property="bookPrice", column="bookPrice"),
            @Result(property="bookAmount", column="bookAmount"),
            @Result(property="bookType", column="bookType")
    })
    List<Book> findByPage(@Param("start") int start, @Param("pageSize") int pageSize);

    // 根据书名模糊查询（分页）
    @Select("SELECT id, bookName, bookAuthor, bookPrice, bookAmount, bookType FROM t_book WHERE bookName LIKE CONCAT('%',#{bookName},'%') LIMIT #{start}, #{pageSize}")
    @ResultMap("bookResultMap")
    List<Book> searchBooksByName(@Param("bookName") String bookName, @Param("start") int start, @Param("pageSize") int pageSize);

    // 查询总记录数
    @Select("SELECT COUNT(*) FROM t_book")
    int count();

    // 根据书名查询总记录数
    @Select("SELECT COUNT(*) FROM t_book WHERE bookName LIKE CONCAT('%',#{bookName},'%')")
    int countByName(@Param("bookName") String bookName);

    // 以下新增方法

    /**
     * 根据ID查询图书
     * @param id 图书ID
     * @return 图书对象
     */
    @Select("SELECT id, bookname as bookName, bookauthor as bookAuthor, " +
            "bookprice as bookPrice, bookamount as bookAmount, booktype as bookType " +
            "FROM t_book WHERE id = #{id}")
    Book selectById(@Param("id") Integer id);

    /**
     * 根据ID删除图书
     * @param id 图书ID
     * @return 影响的行数
     */
    @Delete("DELETE FROM t_book WHERE id = #{id}")
    int deleteById(@Param("id") Integer id);

    /**
     * 更新图书信息
     * @param book 图书对象
     * @return 影响的行数
     */
    @Update("UPDATE t_book SET " +
            "bookname = #{bookName}, " +
            "bookauthor = #{bookAuthor}, " +
            "bookprice = #{bookPrice}, " +
            "bookamount = #{bookAmount}, " +
            "booktype = #{bookType} " +
            "WHERE id = #{id}")
    int updateBook(Book book);



    // 新增图书方法
    @Insert("INSERT INTO t_book(bookname, bookauthor, bookprice ,bookamount, booktype) " +
            "VALUES(#{bookName}, #{bookAuthor}, #{bookPrice}, #{bookAmount}, #{bookType})")
    @Options(useGeneratedKeys = true, keyProperty = "id")
    int insert(Book book);

    // 查询是否存在同书名同作者的图书
    @Select("SELECT COUNT(*) FROM t_book WHERE bookname = #{bookName} AND bookauthor = #{bookAuthor}")
    int countByNameAndAuthor(@Param("bookName") String bookName, @Param("bookAuthor") String bookAuthor);


    /**
     * 根据图书完整信息查找匹配的图书
     * @param bookName 图书名称
     * @param bookAuthor 图书作者
     * @param bookType 图书类型
     * @param bookPrice 图书价格
     * @return 匹配的图书对象，如果没有则返回null
     */
    @Select("SELECT * FROM t_book WHERE " +
            "bookname = #{bookName} AND " +
            "bookauthor = #{bookAuthor} AND " +
            "booktype = #{bookType} AND " +
            "bookprice = #{bookPrice} " +
            "LIMIT 1")
    Book findByBookInfo(@Param("bookName") String bookName,
                        @Param("bookAuthor") String bookAuthor,
                        @Param("bookType") String bookType,
                        @Param("bookPrice") BigDecimal bookPrice);

}