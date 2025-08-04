package com.nantestone.mapper;

import com.nantestone.entity.Reader;
import com.nantestone.entity.User;
import org.apache.ibatis.annotations.*;

import java.util.List;

public interface ReaderMapper {

    @Select("SELECT id,reader, reader_password as readerPassword FROM t_reader WHERE BINARY reader= #{reader}") // 表名和业务逻辑对应修改
    Reader findByReaderName(String reader);


    // 查询所有读者名称并分页显示
    @Select("SELECT id, reader FROM t_reader LIMIT #{start}, #{pageSize}")
    @Results(id="readerResultMap", value={
            @Result(property="id", column="id", id=true),
            @Result(property="reader", column="reader")
    })
    List<Reader> findByPage(@Param("start") int start, @Param("pageSize") int pageSize);


    // 根据字符串模糊查询读者(分页)
    @Select("SELECT id, reader FROM t_reader WHERE reader LIKE CONCAT('%', #{readerName}, '%') LIMIT #{start}, #{pageSize}")
    @ResultMap("readerResultMap")
    List<Reader> searchReadersByName(@Param("readerName") String readerName, @Param("start") int start, @Param("pageSize") int pageSize);


    // 查询总记录数
    @Select("SELECT COUNT(*) FROM t_reader")
    int count();

    // 根据字符串模糊查询读者的总记录数
    @Select("SELECT COUNT(*) FROM t_reader WHERE reader LIKE CONCAT('%', #{readerName}, '%')")
    int countByName(@Param("readerName")String readerName);

    // 根据读者名字查询读者
    @Select("select COUNT(*) from t_reader where BINARY reader = #{readerName}")
    int getCountByName(@Param("readerName") String readerName);


    // 根据ID查询读者
    @Select("SELECT id, reader FROM t_reader WHERE id = #{id}")
    Reader selectById(@Param("id") Integer id);

    // 根据ID删除读者
    @Delete("DELETE FROM t_reader WHERE id = #{id}")
    int deleteById(@Param("id") Integer id);

    // 新增读者方法
    @Insert("INSERT INTO t_reader(reader, reader_password) VALUES(#{reader}, #{readerPassword})")
    @Options(useGeneratedKeys = true, keyProperty = "id")
    int insert(Reader reader);







}
