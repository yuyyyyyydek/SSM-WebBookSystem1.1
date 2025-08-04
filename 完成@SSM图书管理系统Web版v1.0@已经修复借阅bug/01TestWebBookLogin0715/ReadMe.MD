# 1.包的内容
java 后端代码
resources 配置文件
webapp 前端代码
pom.xml 加载的依赖

## 1.java
### common 统一API响应结果封装
### controller MVC控制器
### entity 实体类
### interceptor 拦截器
### mapper sql语句
### service 业务类方法
### util 分页工具 以及一个废弃的类(UserConstants)

## 2.resources
### applicationContext.xml spring配置文件
### db.properties mysql数据连接配置文件
### dispatcher-servlet.xml spring MVC 配置文件
### mybatis-config.xml mybatis 配置文件

## 3.webapp
### css css文件夹
### img 图片文件夹
### js js文件夹
### WEB-INF 内含所有前端页面，即网页
### web.xml 配置spring和springMVC 的文件


==============================


# 2.制作细节
### 1. 不可删除已登录账号
### 2. 账号密码中不能有空字符
### 3. 账号名上限位数为12位，只能注册12位字符以下的账号
### 4. 不可重复注册读者和用户
### 5. 借书图书+1,还书图书-1,数量为0不可借书,押金低于图书价格不可借书
### 6. 还书时没有图书信息则新增该图书的信息，还书时存在相同信息的图书，该图书数量+1(重要)
### 7. 手机号验证位数
### 8. 新增图书的价格和数量均不可小于等于0

================================
# 3.制作过程概况
## A.制作大体步骤
### 1. 写实体类
### 2. 准备SQL文件
### 3. 写Service业务层类方法
### 4. 写前端网页页面
### 5. 写Controller控制器
### 6. 写JS文件

## B.制作思路
### 1.先写service业务层方法
### 2.在写controller控制器
### 3.写前端网页内容
### 4.写js文件，在js中写请求信息

# 4. 每个文件大体内容

##  1. controller
### AdminController 管理员用户内容控制器
### BookController 图书内容控制器
### BorrowController 借阅内容控制器
### HomeController 该控制器没有用
### LoginController 登录内容控制器
### ReaderController 读者内容控制器
### UserController 该控制器没有用

## 2. entity
### Admin 管理用户 实体类
### BaseUser 管理员和读者的父类 用于校验身份
### Book 图书 实体类
### BorrowRecord 借阅信息 实体类
### Reader 读者 实体类
### User 管理用户 实体类

## 3. interceptor
### AuthInterceptor 没有用到的拦截器

## 4. mapper
### AdminMapper 关于管理用户的 SQL 语句 
### BookMapper 关于图书的 SQL 语句
### BorrowMapper 关于借阅的 SQL 语句
### ReaderMapper 关于读者的 SQL 语句
### UserMapper 没有用到的mapper文件

## 5. service

## Impl实现类方法(业务类实现类方法)
### AdminServiceImpl 管理用户的业务方法实现类
### BookServiceImpl 关于图书的业务方法实现类
### BorrowServiceImpl 关于借阅的业务方法实现类
### ReaderServiceImpl 关于读者的业务方法实现类

## 普通业务类
### AdminService 管理用户的业务类
### BookService 关于图书操作的业务类
### BorrowService 关于借阅操作的业务类
### ReaderService 关于读者操作的业务类

### selectUserService 判断用户类型，以类型区别进入的系统
### 系统分为读者端和用户端
### UserService 验证用户和读者的账号密码的，比对成功则登录

## 6. util 工具类
### PageResult 分页工具类
### UserConstants 废弃类 原本用来记录登录的用户名称

## 7. 特别提示
### 在 WEB-INF/views 目录中的文件被保护,不能直接访问

## 8. 后期修改
### 读者端的归还图书被注释掉了,读者不能直接归还图书
### 但是归还图书的代码依旧残留在该网页页面中

## 9. mysql配置
### mysql账号 mysql
### mysql密码 123456
### mysql数据库名称 booksystem2
### mysql中的User表废弃 只使用了admini表和reader表，即管理员表和读者表

## 10.制作环境
### JDK17
### Tomcat 10.1.28
### mysql 8.0