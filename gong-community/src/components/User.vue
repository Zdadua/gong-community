<script setup>
    import Bottom from './Bottom.vue';
    import { reactive, ref, watchEffect } from 'vue';
    
    // 用户基本信息（信息交互从这里出发）
    const userInformation = reactive({
        userName: "棍母",
        userAvatar: "../../statics/moon.png",
        whetherLogIn: true,
        userSchool: ""
    })
    const userPostingSavig = reactive({
        userPosting: 0,
        userSaving: 0
    })

    // 功能常量---用于幕布和弹窗的展示
    const curtainStyle = reactive({
        display: "none"
    })
    const editStyle = reactive({
        display: "none"
    })

    // 功能常量---用于储存修改后的信息并存储到用户基本信息
    const userInformationSpare = reactive({
        userName: userInformation.userName,
        userAvatar: userInformation.userAvatar
    })

    // 审核中小弹窗初始化
    const isAuditModalShow = ref(false)

    // 检测用户是否登陆
    watchEffect (() => {
        if (userInformation.whetherLogIn == true) userInformation.userSchool = "棍母大学"
        else userInformation.userSchool = ""
    })

    // 用户信息修改弹窗与幕布控制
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
        editStyle.display = 'none',
        // 这里与后端联系后需要直接将参数传回而不是传给用户基本信息
        userInformation.userName = userInformationSpare.userName,
        userInformation.userAvatar = userInformationSpare.userAvatar,
        // 审核中弹窗出现，1秒后消失
        isAuditModalShow.value = true
        setTimeout(() => {
            isAuditModalShow.value = false;
        }, 1000);
    }
    const fileInput = ref(null);
    const handleImageSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
            userInformationSpare.userAvatar = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    };

</script>
<template>
    <div>
        <div class="body">
            <div class="head font">个人中心</div>
            <div class="user-information">
                <img :src="userInformation.userAvatar" class="user-avatar font" alt="用户头像">
                <div class="user-infor">
                    <span class="user-name font"> {{ userInformation.userName }} </span>
                    <span class="user-school font"> {{ userInformation.userSchool }} </span>
                </div>
                <img src="..\..\statics\moon.png" class="update-user-information" @click="editUserInformation" alt="前往修改用户信息">
            </div>
            <div class="user-associated-content">
                <div class="user-posting">
                    <span class="posting-num font"> {{ userPostingSavig.userPosting }} </span>
                    <span class="posting-words font">我的发帖</span>
                </div>
                <div class="user-saving">
                    <span class="saving-num font"> {{ userPostingSavig.userSaving }} </span>
                    <span class="saving-words font">我的收藏</span>
                </div>
            </div>
            <div class="platform-service">
                <div class="user-agreement">
                    <img src="..\..\statics\moon.png" alt="用户协议" class="platform-service-img">
                    <div class="platform-service-word font">用户协议</div>
                </div>
                <div class="community-rules">
                    <img src="..\..\statics\moon.png" alt="社区规范" class="platform-service-img">
                    <div class="platform-service-word font">社区规范</div>
                </div>
                <div class="contact-us">
                    <img src="..\..\statics\moon.png" alt="联系我们" class="platform-service-img">
                    <div class="platform-service-word font">联系我们</div>
                </div>
            </div>
            <div v-if="isAuditModalShow" class="audit">待审核</div>
        </div>
        <Bottom/>
        <div class="curtain" :style="curtainStyle"></div>
        <div class="edit-user-information" :style="editStyle">
            <div class="edit-title font">请设置头像和昵称</div>
            <div class="edit-container">
                <span class="important font">*</span>
                <span class="edit-words font">设置头像</span>
                <img :src="userInformationSpare.userAvatar" @click="fileInput.click()" alt="用户头像" class="edit-avatar">
                <input ref="fileInput" type="file" accept="image/*" style="display: none;" @change="handleImageSelect">
            </div>
            <div class="edit-container">
                <span class="important font">*</span>
                <span class="edit-words font">输入昵称</span>
                <input type="text" v-model="userInformationSpare.userName" class="edit-name font" placeholder="请输入昵称">
            </div>
            <div class="buttons">
                <button class="cancel font" @click="cancelEditUserInformation">取消</button>
                <button class="confirm font" @click="confirmEditUserInformation">确认</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
    /* 全局css配置 */
    .font {
        font-family: PingFang SC;
        font-weight: 500;
        font-style: Medium;
        font-size: 12px;
        letter-spacing: 0%;
    }

    .body {
        padding: 10px;
        padding-top: 25px;
    }

    /* 头部 */
    .head {
        font-weight: 700;
        font-size: 20px;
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
        font-weight: 700;
        font-size: 16px;
        line-height: 120%;
        color: #3a3a3a;
        margin-bottom: 4px;
    }
    
    .user-school {
        font-size: 14px;
        line-height: 120%;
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
        font-weight: 700;
        font-size: 14px;
        line-height: 100%;
        color: #FF6C87;
    }

    .posting-num,
    .saving-num {
        font-size: 20px;
        line-height: 100%;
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
        font-size: 12px;
        line-height: 100%;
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
        font-size: 20px;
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
        font-size: 16px;
        vertical-align: middle;
    }

    .edit-avatar {
        width: 40px;
        height: 40px;
    }

    .edit-name {
        width: 100px;
        border: none;
        font-size: 16px;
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

    /* 审核中弹窗样式 */
    .audit {
        position: fixed;
        transform: translate(-50%, -80%);
        left: 50%;
        top: 80%;
        box-shadow: 0px -3px 20px 0px #3A3A3A26;
        width: 142px;
        height: 48px;
        opacity: 1;
        border-radius: 32.5px;
        line-height: 48px;
        text-align: center;
    }
</style>