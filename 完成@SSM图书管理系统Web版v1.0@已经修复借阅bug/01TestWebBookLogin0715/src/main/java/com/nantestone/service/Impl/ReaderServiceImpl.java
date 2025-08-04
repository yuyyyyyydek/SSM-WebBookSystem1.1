package com.nantestone.service.Impl;

import com.nantestone.entity.Reader;
import com.nantestone.mapper.ReaderMapper;
import com.nantestone.service.ReaderService;
import com.nantestone.util.PageResult;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
public class ReaderServiceImpl implements ReaderService {

    @Autowired
    private ReaderMapper readerMapper;

    /**
     * 查询所有的读者信息
     *
     * @param pageNo   开始的索引号
     * @param pageSize 一页显示多少行数据
     * @return 返回所有读者信息
     */
    @Override
    public PageResult<Reader> findByPage(int pageNo, int pageSize) {
        int start = (pageNo - 1) * pageSize;
        List<Reader> readers = readerMapper.findByPage(start, pageSize);
        int total = readerMapper.count();
        return new PageResult<>(total,readers);
    }

    /**
     * 查询指定字符串的读者
     *
     * @param name     字符串
     * @param pageNo   开始的索引
     * @param pageSize 一页显示多少行数据
     * @return 返回含有指定字符串的读者名称
     */
    @Override
    public PageResult<Reader> searchReadersByName(String name, int pageNo, int pageSize) {
        int start = (pageNo - 1) * pageSize;
        List<Reader> readers = readerMapper.searchReadersByName(name, start, pageSize);
        int total = readerMapper.countByName(name);
        return new PageResult<>(total,readers);
    }

    /**
     * 删除指定ID的读者
     * @param id 读者的ID
     * @return 是否删除成功
     */
    @Override
    @Transactional
    public boolean deleteReader(Integer id) {

        try{
            // 1. 先检查读者是否存在
            Reader reader = readerMapper.selectById(id);
            if(reader == null){
                return false;
            }

            // 2. 执行删除操作
            int result = readerMapper.deleteById(id);

            // 3. 返回操作结果(影响行数大于0表示成功)
            return result > 0;
        } catch (Exception e){
            // 记录错误日志
            System.err.println("删除读者失败, ID:" + id + ", 错误: " + e.getMessage());
            throw e;
        }
    }

    /**
     * 根据ID准确查询读者
     *
     * @param id 读者的ID
     * @return 返回查询到的读者对象
     */
    @Override
    public com.nantestone.entity.Reader getReaderById(Integer id) throws Exception {
        try{
            Reader reader = readerMapper.selectById(id);
            if(reader == null){
                log.warn("读者不存在, ID: {}", id);
            }
            return reader;
        } catch (Exception e){
            log.error("查询读者失败, ID: {}", id, e);
            throw new Exception("数据库查询失败", e);
        }
    }


    /**
     * 新增读者
     * @param reader 读者对象
     * @return 返回是否创建读者成功
     */
    @Override
    public boolean addReader(Reader reader) {
        try{
            // 执行插入
            int result = readerMapper.insert(reader);
            return result > 0;
        } catch (Exception e) {
            log.error("添加读者失败", e);
            throw new RuntimeException("添加读者失败", e);
        }
    }


    /**
     * 查询是否已经存在该读者名
     * @param name 读者的名字
     * @return 返回是否存在读者名
     */
    @Override
    public boolean readerExists(String name) {
        return readerMapper.getCountByName(name) > 0;
    }
}
