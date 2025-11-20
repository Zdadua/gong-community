<script setup>
    
</script>
<template>
    <div class="bottom-container">
        <img src="../../statics/moon.png" alt="社区" class="community nav-img">
        <img src="../../statics/moon.png" alt="发布" class="publish nav-img">
        <img src="../../statics/moon.png" alt="消息" class="message nav-img">
        <img src="../../statics/moon.png" alt="我的" class="user nav-img">
    </div>
</template>

<style scoped>
    .bottom-container {
        padding: 0 20px 0 20px;
        display: flex;
        justify-content: space-around;
        left: 0;
        position: fixed;
        bottom: 0;
        box-shadow: 0px 0px 20px 0px #0000000F;
        width: 100%;
        height: 95px;
        border-radius: 4px 4px 0 0;
    }

    .nav-img {
        margin-top: 5px;
        width: 50px;
        height: 50px;
    }

    .user {
        margin-right: 40px;
    }
</style>