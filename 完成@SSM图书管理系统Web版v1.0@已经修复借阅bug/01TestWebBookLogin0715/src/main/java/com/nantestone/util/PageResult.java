package com.nantestone.util;


import java.util.List;

public class PageResult<T> {

    private int total; // 总记录数
    private List<T> rows; // 当前页数据

    public PageResult(int total, List<T> rows) {
        this.total = total;
        this.rows = rows;
    }

    public PageResult() {
    }

    public int getTotal() {
        return total;
    }

    public void setTotal(int total) {
        this.total = total;
    }

    public List<T> getRows() {
        return rows;
    }

    public void setRows(List<T> rows) {
        this.rows = rows;
    }
}
