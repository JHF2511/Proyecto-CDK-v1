import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as path from 'path';

export class InfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // 1. Definimos la función Lambda (DENTRO del constructor)
    const nestLambda = new lambda.Function(this, 'NestLambda', {
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: 'dist/src/lambda.handler', 
      code: lambda.Code.fromAsset(path.join(__dirname, '../../'), {
        exclude: ['infra', 'node_modules', '.git', 'test', 'cdk.out'], 
      }),
    });

    // 2. Definimos el API Gateway (DENTRO del constructor)
    new apigateway.LambdaRestApi(this, 'FacturacionApi', {
      handler: nestLambda,
      proxy: true,
    });
  }
}