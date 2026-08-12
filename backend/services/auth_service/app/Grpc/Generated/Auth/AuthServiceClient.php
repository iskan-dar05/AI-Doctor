<?php
// GENERATED CODE -- DO NOT EDIT!

namespace Auth;

/**
 */
class AuthServiceClient extends \Grpc\BaseStub {

    /**
     * @param string $hostname hostname
     * @param array $opts channel options
     * @param \Grpc\Channel $channel (optional) re-use channel object
     */
    public function __construct($hostname, $opts, $channel = null) {
        parent::__construct($hostname, $opts, $channel);
    }

    /**
     * @param \Auth\GetUserFromTokenRequest $argument input argument
     * @param array $metadata metadata
     * @param array $options call options
     * @return \Grpc\UnaryCall
     */
    public function GetUserFromToken(\Auth\GetUserFromTokenRequest $argument,
      $metadata = [], $options = []) {
        return $this->_simpleRequest('/auth.AuthService/GetUserFromToken',
        $argument,
        ['\Auth\GetUserFromTokenResponse', 'decode'],
        $metadata, $options);
    }

}
