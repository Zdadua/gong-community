<script setup>
    import Bottom from './Bottom.vue';
    import { reactive, ref, watchEffect } from 'vue';
    const userInformation = reactive({
        userName: "棍母",
        whetherLogIn: true,
        userSchool: "",
        userAvatar: "..\..\statics\moon.png"
    })
    const userPostingSavig = reactive({
        userPosting: 0,
        userSaving: 0
    })
    const curtainStyle = reactive({
        display: "none"
    })
    const editStyle = reactive({
        display: "none"
    })
    const userInformationSpare = reactive({
        userName: userInformation.userName,
        
    })
    watchEffect (() => {
        if (userInformation.whetherLogIn == true) userInformation.userSchool = "湘潭大学"
        else userInformation.userSchool = ""
    })
    const editUserInformation = () => {
        curtainStyle.display = 'block',
        editStyle.display = 'block'
    }
    const cancelEditUserInformation = () => {
        curtainStyle.display = 'none',
        editStyle.display = 'none'
    }
    const confirmEditUserInformation = () => {
        curtainStyle.display = 'none',
        editStyle.display = 'none'

    }
</script>
<template>
    <div>
        <div class="body">
            <div class="head">个人中心</div>
            <div class="user-information">
                <img :src="userInformation.userAvatar" class="user-avatar" alt="用户头像">
                <div class="user-infor">
                    <span class="user-name"> {{ userInformation.userName }} </span>
                    <span class="user-school"> {{ userInformation.userSchool }} </span>
                </div>
                <img src="..\..\statics\moon.png" class="update-user-information" @click="editUserInformation" alt="前往修改用户信息">
            </div>
            <div class="user-associated-content">
                <div class="user-posting">
                    <span class="posting-num"> {{ userPostingSavig.userPosting }} </span>
                    <span class="posting-words">我的发帖</span>
                </div>
                <div class="user-saving">
                    <span class="saving-num"> {{ userPostingSavig.userSaving }} </span>
                    <span class="saving-words">我的收藏</span>
                </div>
            </div>
            <div class="platform-service">
                <div class="user-agreement">
                    <img src="..\..\statics\moon.png" alt="用户协议" class="platform-service-img">
                    <div class="platform-service-word">用户协议</div>
                </div>
                <div class="community-rules">
                    <img src="..\..\statics\moon.png" alt="社区规范" class="platform-service-img">
                    <div class="platform-service-word">社区规范</div>
                </div>
                <div class="contact-us">
                    <img src="..\..\statics\moon.png" alt="联系我们" class="platform-service-img">
                    <div class="platform-service-word">联系我们</div>
                </div>
            </div>
        </div>
        <Bottom/>
        <div class="curtain" :style="curtainStyle"></div>
        <div class="edit-user-information" :style="editStyle">
            <div class="edit-title">请设置头像和昵称</div>
            <div class="edit-container">
                <span class="important">*</span>
                <span class="edit-words">设置头像</span>
                <img src="../../statics/moon.png" alt="用户头像" class="edit-avatar">
            </div>
            <div class="edit-container">
                <span class="important">*</span>
                <span class="edit-words">输入昵称</span>
                <input type="text" :value="userInformation.userName" class="edit-name" placeholder="请输入昵称">
            </div>
            <div class="buttons">
                <button class="cancel" @click="cancelEditUserInformation">取消</button>
                <button class="confirm" @click="confirmEditUserInformation">确认</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
    .body {
        padding: 10px;
        padding-top: 25px;
    }

    /* 头部 */
    .head {
        font-family: PingFang SC;
        font-weight: 700;
        font-style: Medium;
        font-size: 20px;
        line-height: 100%;
        letter-spacing: 0%;
        margin-bottom: 30px;
    }


    /* 用户基本信息 */
    .user-information {
        width: 100%;
        height: 85px;
        display: flex;
    }

    .user-avatar {
        width: 65px;
        height: 65px;
        opacity: 1;
        margin-right: 20px;
    }

    .user-infor {
        margin-top: 10px;
        display: flex;
        flex-direction: column;
    }

    .user-name {
        font-family: PingFang SC;
        font-weight: 700;
        font-style: Medium;
        font-size: 16px;
        line-height: 120%;
        letter-spacing: 0%;
        vertical-align: middle;
        color: #3a3a3a;
        margin-bottom: 4px;
    }
    
    .user-school {
        font-family: PingFang SC;
        font-weight: 500;
        font-style: Medium;
        font-size: 14px;
        line-height: 120%;
        letter-spacing: 0%;
        vertical-align: middle;
        color: #a6a6a6;
    }

    .update-user-information {
        margin-top: 12px;
        width: 27px;
        height: 27px;
        opacity: 1;
        margin-left: auto;
    }


    /* 用户发帖和收藏 */
    .user-associated-content {
        width: 100%;    
        height: 117px;
        display: flex;
        justify-content: space-around;
        box-shadow: 0px 0px 20px 0px #0000000F;
        opacity: 1;
        border-radius: 15px;
    }

    .user-posting,
    .user-saving {
        padding-top: 30px;
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .posting-words,
    .saving-words {
        font-family: PingFang SC;
        font-weight: 700;
        font-style: Medium;
        font-size: 14px;
        line-height: 100%;
        letter-spacing: 0%;
        color: #FF6C87;
    }

    .posting-num,
    .saving-num {
        font-family: PingFang SC;
        font-weight: 500;
        font-style: Medium;
        font-size: 20px;
        line-height: 100%;
        letter-spacing: 0%;
        color: #ff6c87;
        height: 30px;
    }


    /* 社区协议等基本功能 */
    .platform-service {
        margin-top: 20px;
        width: 100%;
        height: 141px;
        border-radius: 15px;
        opacity: 1;
        display: flex;
        align-items: center;
        justify-content: space-around;
        box-shadow: 0px 0px 20px 0px #0000000F;
    }

    .platform-service-img {
        margin-left: 4px;
        width: 40px;
        height: 40px;
    }

    .platform-service-word {
        font-weight: 700;
        font-style: Medium;
        font-size: 12px;
        line-height: 100%;
        letter-spacing: 0%;
        color: #3a3a3a;
    }


    /* 幕布 */
    .curtain {
        display: none;
        top: 0;
        left: 0;
        position: absolute;
        height: 100%;
        width: 100%;
        background: #3A3A3A26;
    }


    /* 修改用户头像和昵称弹窗 */
    .edit-user-information {
        display: none;
        background-color: #fff;
        border-radius: 20px;
        width: 80%;
        height: 230px;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }

    .edit-title {
        font-family: PingFang SC;
        font-weight: 500;
        font-style: Medium;
        font-size: 20px;
        letter-spacing: 0%;
        vertical-align: middle;
        height: 70px;
        text-align: center;
        line-height: 70px;
    }

    .edit-container {
        z-index: 2;
        display: flex;
        line-height: 42px;
        height: 42px;
        padding-left: 50px;
    }

    .important {
        line-height: 42px;
        color: red;
    }

    .edit-words {
        margin-right: 45px;
        font-family: PingFang SC;
        font-weight: 500;
        font-style: Medium;
        font-size: 16px;
        letter-spacing: 0%;
        vertical-align: middle;
    }

    .edit-avatar {
        width: 40px;
        height: 40px;
    }

    .edit-name {
        width: 100px;
        border: none;
        font-family: PingFang SC;
        font-weight: 500;
        font-style: Medium;
        font-size: 16px;
        letter-spacing: 0%;
        vertical-align: middle;
    }

    .buttons {
        margin-top: 20px;
        display: flex;
        height: 56px;
    }

    button {
        padding: 0;
        width: 50%;
        background-color: #fff;
        border: none;
    }

    button:nth-child(1) {
        border-top: 0.5px solid #A6A6A6;
        border-right: 0.5px solid #A6A6A6;
        border-radius: 0 0 0 20px;
    }

    button:nth-child(2) {
        border-top: 0.5px solid #A6A6A6;
        border-radius: 0 0 20px 0;
    }
</style>