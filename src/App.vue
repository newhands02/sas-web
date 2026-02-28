<template>
  <div id="app" class="fillcontain" style="height: 100%;">
		    <router-view></router-view>
    </div>
</template>

<script>

export default {
  name: 'App'
}
</script>

<style lang="less">
@import './style/common';
#app {
  min-height: 100vh;
  height: 100%;
}
</style>
