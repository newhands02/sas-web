<template>
    <div class="header_container">

		<el-breadcrumb separator="/">
			<el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
			<el-breadcrumb-item v-for="(item, index) in $route.meta" :key="index">{{item}}</el-breadcrumb-item>
		</el-breadcrumb>
		<el-dropdown @command="handleCommand" menu-align='start'  trigger="click">
			<span class="avator">
           <el-icon class="el-icon--right" :size="20">
            <User />
         </el-icon>
  		</span>
			<template #dropdown>
				<el-dropdown-menu>
					<el-dropdown-item command="home">首页</el-dropdown-item>
					<el-dropdown-item command="signout">退出</el-dropdown-item>
				</el-dropdown-menu>
			</template>
		</el-dropdown>
    </div>
</template>

<script>
	import {baseImgPath} from '@/config/env'

    export default {
    	data(){
    		return {
    			baseImgPath,
    		}
    	},
    	created(){
    		
    	},
		methods: {
			async handleCommand(command) {
				if (command == 'home') {
					this.$router.push('/home');
				}else if(command == 'signout'){
					this.$router.push('/');
				}
			},
		}
    }
</script>

<style lang="less">
	@import '../style/mixin';
	.header_container{
		background-color: #EFF2F7;
		height: 60px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-left: 20px;
	}
	.avator{
		.wh(36px, 36px);
		border-radius: 50%;
		margin-right: 37px;
	}
	.el-dropdown-menu__item{
        text-align: center;
    }
</style>
