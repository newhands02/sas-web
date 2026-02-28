<template>
  <div class="fillcontain">
      <head-top></head-top>
    <div class="table_container">
      <el-button style="margin-bottom: 5px;" :icon="Check" @click="$router.back()">返回</el-button>
       <!-- 公司名称 -->
      <h3>数据详情：{{ comapanyData.name }}</h3>
        <!-- 结果数据 -->
        <h4 style="margin-top:20px;">结果数据</h4><br/>
       <el-row>
          <el-col :span="6">资金调整项：{{ resultData.adjustCash }}</el-col>
          <el-col :span="6">债权成本：{{ resultData.bondCost }}</el-col>
          <el-col :span="6">预期利润调整项：{{ resultData.profitAdjustExcept }}</el-col>
          <el-col :span="6">资本开支：{{ resultData.capitalExpenditure }}</el-col>
        </el-row>
        <el-row>
          <el-col :span="6">调整后利润：{{ resultData.profitAdjust }}</el-col>
          <el-col :span="6">调整后净资产：{{ resultData.adjustedNetAssets }}</el-col>
          <el-col :span="6">净现金：{{ resultData.netCash }}</el-col>
          <el-col :span="6">ROE-15：{{ resultData.roe15 }}</el-col>
        </el-row>
         <el-row>
          <el-col :span="6">PE：{{ resultData.pe }}</el-col>
          <el-col :span="6">净现金：{{ resultData.netCash }}</el-col>
          <el-col :span="6">ROE-15：{{ resultData.roe15 }}</el-col>
          <el-col :span="6">PE：{{ resultData.pe }}</el-col>
        </el-row>
         <el-row>
          <el-col :span="6">PB：{{ resultData.pb }}</el-col>
          <el-col :span="6">PE/ROE：{{ resultData.pedroe }}</el-col>
          <el-col :span="6">应收/营收比：{{ resultData.ardrr }}</el-col>
          <el-col :span="6">权益乘数：{{ resultData.equityMultiplier }}</el-col>
        </el-row>
        <el-row>
          <el-col :span="6">毛利率：{{ resultData.grossProfitMargin }}</el-col>
          <el-col :span="6">当期-利润现金流：{{ resultData.profitCashFlowCurrent }}</el-col>
        </el-row>
         <!-- 资产数据 -->
        <h4 style="margin-top:20px;">资产数据</h4><br/>
         <el-row>
          <el-col :span="6">货币资金：{{ assetData.monetaryFunds }}</el-col>
          <el-col :span="6">交易性金融资产：{{ assetData.tradingFinancialAssets }}</el-col>
          <el-col :span="6">应收票据/应收账款：{{ assetData.accountsNotesReceivable }}</el-col>
          <el-col :span="6">预付款项：{{ assetData.prepayments }}</el-col>
        </el-row>
        <el-row>
          <el-col :span="6">其他应收款合计：{{ assetData.totalOtherReceivables }}</el-col>
          <el-col :span="6">存货：{{ assetData.inventory }}</el-col>
          <el-col :span="6">一年期非流动资产：{{ assetData.oneYearNonCurrentAssets }}</el-col>
          <el-col :span="6">其他流动资产：{{ assetData.otherCurrentAssets }}</el-col>
        </el-row>
         <el-row>
          <el-col :span="6">可供出售金融资产：{{ assetData.availableForSaleFinancialAssets }}</el-col>
          <el-col :span="6">持有至到期投资：{{ assetData.heldToMaturityInvestment }}</el-col>
          <el-col :span="6">长期股权投资：{{ assetData.longTermEquityInvestment }}</el-col>
          <el-col :span="6">其他权益工具投资：{{ assetData.otherEquityInstrumentInvestments }}</el-col>
        </el-row>
         <el-row>
          <el-col :span="6">其他非流动金融资产：{{ assetData.otherNonCurrentFinancialAssets }}</el-col>
          <el-col :span="6">投资性房地产：{{ assetData.investmentOrientedRealEstate }}</el-col>
          <el-col :span="6">固定资产：{{ assetData.fixedAssets }}</el-col>
          <el-col :span="6">在建工程：{{ assetData.constructionInProgress }}</el-col>
        </el-row>
        <el-row>
          <el-col :span="6">无形资产：{{ assetData.intangibleAssets }}</el-col>
          <el-col :span="6">商誉：{{ assetData.goodwill }}</el-col>
          <el-col :span="6">长期待摊费用：{{ assetData.longTermDeferredExpenses }}</el-col>
          <el-col :span="6">其他非流动资产：{{ assetData.otherNonCurrentAssets }}</el-col>
        </el-row>
        <el-row>
          <el-col :span="6">输出-资产调减：{{ assetData.outputAssetReduction }}</el-col>
        </el-row>
        <!-- 资产数据表 -->
         <div id="assetChart" style="height:350px;"></div>
         <!-- 负债数据 -->
        <h4 style="margin-top:20px;">负债数据</h4><br/>
         <el-row>
          <el-col :span="6">短期借款：{{ laoeData.shortTermBorrowing }}</el-col>
          <el-col :span="6">计入当期损益的金融负债：{{ laoeData.financialLiabilitiesIncluded }}</el-col>
          <el-col :span="6">应付账款：{{ laoeData.accountsPayable }}</el-col>
          <el-col :span="6">预收账款：{{ laoeData.advanceFromCustomers }}</el-col>
        </el-row>
        <el-row>
          <el-col :span="6">合同负债：{{ laoeData.contractLiability }}</el-col>
          <el-col :span="6">其他应付款：{{ laoeData.otherPayables }}</el-col>
          <el-col :span="6">一年期非流动负债：{{ laoeData.oneYearNonCurrentLiabilities }}</el-col>
          <el-col :span="6">其他流动负债：{{ laoeData.otherCurrentLiabilities }}</el-col>
        </el-row>
        <el-row>
          <el-col :span="6">长期借款：{{ laoeData.longTermLoans }}</el-col>
          <el-col :span="6">应付债券：{{ laoeData.payableBonds }}</el-col>
          <el-col :span="6">长期应付款：{{ laoeData.longTermPayables }}</el-col>
          <el-col :span="6">预计负债：{{ laoeData.provisions }}</el-col>
        </el-row>
         <el-row>
          <el-col :span="6">其他非流动负债：{{ laoeData.otherNonCurrentLiabilities }}</el-col>
          <el-col :span="6">负债合计：{{ laoeData.totalLiabilities }}</el-col>
          <el-col :span="6">归母所有者权益：{{ laoeData.equityAttributableToPowner }}</el-col>
          <el-col :span="6">股本：{{ laoeData.shareCapital }}</el-col>
        </el-row>
        <el-row>
          <el-col :span="6">现价：{{ laoeData.currentPrice }}</el-col>
          <el-col :span="6">市场价值：{{ laoeData.marketValue }}</el-col>
        </el-row>
         <!-- 负债数据表 -->
         <div id="laoeChart" style="height:350px;"></div>
         <!-- 利润数据 -->
        <h4 style="margin-top:20px;">利润数据</h4><br/>
          <el-row>
          <el-col :span="6">营业收入：{{ profitData.operatingRevenue }}</el-col>
          <el-col :span="6">营业成本：{{ profitData.goodsSoldCost }}</el-col>
          <el-col :span="6">销售费用：{{ profitData.salesExpenses }}</el-col>
          <el-col :span="6">管理费用：{{ profitData.administrativeExpenses }}</el-col>
        </el-row>
        <el-row>
          <el-col :span="6">研发费用：{{ profitData.rdExpense }}</el-col>
          <el-col :span="6">财务费用：{{ profitData.financialExpenses }}</el-col>
          <el-col :span="6">当期净利润：{{ profitData.netProfitCurrent }}</el-col>
          <el-col :span="6">净利润：{{ profitData.netProfit }}</el-col>
        </el-row>
        <el-row>
          <el-col :span="6">年资本开支：{{ profitData.annualCapitalExpenditure }}</el-col>
          <el-col :span="6">年折旧与摊销：{{ profitData.annualDepreciationAmortization }}</el-col>
          <el-col :span="6">利润调增：{{ profitData.profitIncrease }}</el-col>
          <el-col :span="6">资产调增：{{ profitData.assetAdjustmentIncrease }}</el-col>
        </el-row>
         <!-- 利润数据表 -->
         <div id="profitChart" style="height:350px;"></div>
    </div>
  </div>
</template>
<script>
import headTop from '../components/headTop'
import * as echarts from 'echarts'
import { getAssetByCompanyKey, getLaoeByCompanyKey, getProfitByCompanyKey, getResultByCompanyKey } from '../api/getData';
 import { assaetX,laoeX,profitX,updateEchartData,getChartOption,getUpdateOption } from '../config/echartConst';
  export default {
    name:"detailPage",
      components: {
    		headTop,
    	},
    mounted(){
      console.log('页面挂载完成，初始化图表');
      let option = getChartOption('');
      this.assetChart = echarts.init(document.getElementById('assetChart'));
      this.assetChart.setOption(option);
      this.laoeChart = echarts.init(document.getElementById('laoeChart'));
      this.laoeChart.setOption(option);
      this.profitChart = echarts.init(document.getElementById('profitChart'));
      this.profitChart.setOption(option);
      if(this.$route.query.company){
        this.comapanyData=JSON.parse(this.$route.query.company);
        this.updateAllData();
      }
    },
    created() {
      this.$bus.on('updateData', (company) => {
      this.comapanyData = company;
      console.log('收到更新数据事件，company:', company);
      this.updateAllData();
    });
  },
   beforeUnmount() {
      this.$bus.off('updateData');
  },
    data(){
      return{
        resultData:{},
        laoeData:{},
        profitData:{},
        assetData:{},
        comapanyData:{},
        assetChart:null,
        laoeChart:null,
        profitChart:null,
      }
    },
    methods:{
      updateAllData(){
        this.getResult();
        this.getAssetData();
        this.getLaoeData();
        this.getProfitData();
      },
      getResult(){
        getResultByCompanyKey(this.comapanyData).then(response=>{
          if(response.data.code=="0"){
            this.resultData = response.data.data;
          }else{
            this.$message.error('获取结果数据失败:',response.data.message);
          }
        }).catch(error=>{
          this.$message.error('获取结果数据异常:',error);
        });
      },
      async getAssetData(){
        let param={companyKey:this.comapanyData.id};
       await getAssetByCompanyKey(param).then(response=>{
          if(response.data.code=="0"){
            this.assetData = response.data.data;
            this.initAseetChart(response.data.data);
          }else{
            this.$message.error('获取资产数据失败:',response.data.message);
          }
        }).catch(error=>{
          this.$message.error('获取资产数据异常:',error);
        });
      },
      initAseetChart(originData){
        if(this.assetChart){
          let aseet_sdata = updateEchartData(originData);
          originData.name=this.comapanyData.name;
          let option = getUpdateOption(originData,aseet_sdata,assaetX);
          this.assetChart.setOption(option);
        }
      },
      initLaoeChart(originData){
        if(this.laoeChart){
          let laoe_sdata = updateEchartData(originData);
          originData.name=this.comapanyData.name;
          let option = getUpdateOption(originData,laoe_sdata,laoeX);
          this.laoeChart.setOption(option);
        }
       
      },
      initProfitChart(originData){
        if(this.profitChart){
          let profit_sdata = updateEchartData(originData);
          originData.name=this.comapanyData.name;
          let option = getUpdateOption(originData,profit_sdata,profitX);
          this.profitChart.setOption(option);
        }
      },
      getLaoeData(){
        let param={companyKey:this.comapanyData.id};
        getLaoeByCompanyKey(param).then(response=>{
          if(response.data.code=="0"){
            this.laoeData = response.data.data;
            this.initLaoeChart(response.data.data);
          }else{
            this.$message.error('获取负债及所有者权益数据失败:',response.data.message);
          }
        }).catch(error=>{
          this.$message.error('获取负债及所有者权益数据异常:',error);
        });
      },
      getProfitData(){
        let param={companyKey:this.comapanyData.id};
        getProfitByCompanyKey(param).then(response=>{
          if(response.data.code=="0"){
            this.profitData = response.data.data;
            this.initProfitChart(response.data.data);
          }else{
            this.$message.error('获取利润数据失败:',response.data.message);
          }
        }).catch(error=>{
          this.$message.error('获取利润数据异常:',error);
        });
    }
  }
  }
</script>
<style lang="less" scoped>
	@import '../style/mixin';
  .table_container{
    padding: 10px;
  }
</style>