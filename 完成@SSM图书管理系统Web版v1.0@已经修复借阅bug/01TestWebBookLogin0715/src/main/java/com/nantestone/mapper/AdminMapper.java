package com.nantestone.mapper;

import com.nantestone.entity.Admin;
import org.apache.ibatis.annotations.*;

import java.util.List;

@Mapper
public interface AdminMapper {

    // 根据输入的用户名准确查询用户名
    @Select("SELECT * FROM t_admini WHERE BINARY admini = #{adminName}")
    Admin findByAdminName(String adminName);


    // 查询所有用户名称并分页显示
    @Select("SELECT id, admini FROM t_admini LIMIT #{start}, #{pageSize}")
    @Results(id="adminResultMap", value ={
        @Result(property="id",column="id", id=true),
        @Result(property="admini",column="admini")
    })
    List<Admin> findByPage(@Param("start") int start, @Param("pageSize") int pageSize);


    // 根据字符串模糊查询用户(分页)
    @Select("SELECT id, admini FROM t_admini WHERE admini LIKE CONCAT('%', #{adminName}, '%') LIMIT #{start}, #{pageSize}")
    @ResultMap("adminResultMap")
    List<Admin> searchAdminsByName(@Param("adminName") String adminName, @Param("start") int start, @Param("pageSize") int pageSize);

    //查询总记录数
    @Select("SELECT COUNT(*) FROM t_admini")
    int count();

    // 根据字符串模糊查询用户的总记录次数
    @Select("SELECT COUNT(*) FROM t_admini WHERE admini LIKE CONCAT('%', #{adminName}, '%')")
    int countByAdminName(@Param("adminName") String adminName);

    //根据ID查询用户
    @Select("SELECT id, admini FROM t_admini WHERE id = #{id}")
    Admin selectById(@Param("id") Integer id);

    // 根据ID删除用户
    @Delete("DELETE FROM t_admini WHERE id = #{id}")
    int deleteById(@Param("id") Integer id);

    // 新增用户方法
    @Insert("INSERT INTO t_admini(admini, admpass) VALUES(#{admini}, #{admpass})")
    @Options(useGeneratedKeys = true, keyProperty = "id")
    int insert(Admin admin);

    // 查询是否存在同名的用户
    @Select("SELECT COUNT(*) FROM t_admini WHERE BINARY admini = #{adminName}")
    int countByName(@Param("adminName") String adminName);



}
