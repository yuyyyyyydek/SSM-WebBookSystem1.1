package com.nantestone.service;

import com.nantestone.entity.Reader;
import com.nantestone.util.PageResult;



public interface ReaderService {

    /**
     * 查询所有读者，分页显示
     *
     * @param pageNo   开始的索引号
     * @param pageSize 一页显示多少行数据
     * @return 返回所有读者列表
     */
    PageResult<com.nantestone.entity.Reader> findByPage(int pageNo, int pageSize);


    /**
     * 根据字符串查询读者，分页查询
     *
     * @param name     字符串
     * @param pageNo   开始的索引
     * @param pageSize 一页显示多少行数据
     * @return 符合条件的用户的列表
     */
    PageResult<com.nantestone.entity.Reader> searchReadersByName(String name , int pageNo, int pageSize);

    /**
     * 删除读者
     * @param id 读者的ID
     * @return 是否删除成功
     */
    boolean deleteReader(Integer id);

    /**
     * 根据ID查询读者
     *
     * @param id 读者的ID
     * @return 返回查询到的读者对象
     */
    com.nantestone.entity.Reader getReaderById(Integer id) throws Exception;

    /**
     * 新增读者
     * @param reader 读者对象
     * @return 返回是否注册成功读者对象
     */
    boolean addReader(Reader reader);


    /**
     * 判断是否已经存在读者名
     * @param name 读者的名字
     * @return 返回是否添加读者成功
     */
    boolean readerExists(String name);

}
